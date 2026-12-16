'use client';

import React, { useMemo, useRef } from 'react';
import {
  Box,
  Button,
  Container,
  Grid,
  IconButton,
  Tooltip,
  Typography,
  useTheme,
  useMediaQuery,
  Divider,
  Stack,
  Paper,
  LinearProgress,
  Snackbar,
  Alert,
  Link,
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import EventNoteIcon from '@mui/icons-material/EventNote';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { Dayjs } from 'dayjs';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import 'dayjs/locale/ru';
import 'dayjs/locale/en';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import { useLanguage } from '../../contexts/LanguageContext';
import { useLifeCalendarState } from '../../hooks/useLifeCalendarState';
import { useColorMode } from '../../hooks/useColorMode';
import { useEvents } from '../../hooks/useEvents';
import { EventDrawer } from '../EventDrawer/EventDrawer';
import { exportToJSON, importFromJSON, ImportError } from '../../lib/exportImport';
import type { LifeStats, Translations } from '../../types';
import pkg from '../../../package.json';

dayjs.extend(weekOfYear);

// ── Memoized WeekCell ──────────────────────────────────────────────────────

interface WeekCellProps {
  filled: boolean;
  color: string;
  label: string;
}

const WeekCell = React.memo(
  function WeekCell({ filled, color, label }: WeekCellProps) {
    return (
      <Box
        role="img"
        aria-label={label}
        sx={{
          width: '100%',
          paddingBottom: '100%',
          backgroundColor: filled ? color : 'transparent',
          border: '1px solid #e0e0e0',
          borderRadius: '2px',
        }}
      />
    );
  },
  (prev, next) => prev.filled === next.filled && prev.color === next.color && prev.label === next.label
);

// ── Memoized YearRow ──────────────────────────────────────────────────────

interface YearRowProps {
  year: number;
  age: number;
  weekStates: boolean[];
  color: string;
  isMobile: boolean;
  livedLabel: string;
  futureLabel: string;
}

const YearRow = React.memo(function YearRow({
  year,
  age,
  weekStates,
  color,
  isMobile,
  livedLabel,
  futureLabel,
}: YearRowProps) {
  return (
    <Box role="row" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Typography
        variant="body2"
        sx={{
          position: 'sticky',
          left: 0,
          width: isMobile ? '40px' : '60px',
          textAlign: 'right',
          pr: 1,
          fontSize: isMobile ? '0.7rem' : '0.875rem',
        }}
      >
        {age}
      </Typography>

      <Grid container spacing={0.5} sx={{ flex: 1, minWidth: isMobile ? 300 : 600 }}>
        {weekStates.map((filled, weekIndex) => (
          <Grid item key={weekIndex} xs={12 / (isMobile ? 26 : 52)}>
            <WeekCell filled={filled} color={color} label={filled ? livedLabel : futureLabel} />
          </Grid>
        ))}
      </Grid>

      <Typography
        variant="body2"
        sx={{
          position: 'sticky',
          right: 0,
          width: isMobile ? '40px' : '60px',
          textAlign: 'left',
          pl: 1,
          fontSize: isMobile ? '0.7rem' : '0.875rem',
        }}
      >
        {year}
      </Typography>
    </Box>
  );
});

// ── SeasonDivider ─────────────────────────────────────────────────────────

const SeasonDivider: React.FC<{ label: string }> = ({ label }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
    <Typography variant="caption" sx={{ fontSize: '0.75rem', color: 'text.secondary', mb: 0.5 }}>
      {label}
    </Typography>
    <Divider sx={{ width: '100%', borderColor: 'divider' }} />
  </Box>
);

// ── StatItem ──────────────────────────────────────────────────────────────

const StatItem: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <Box sx={{ textAlign: 'center', p: 1 }}>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="h6">{value}</Typography>
  </Box>
);

// ── StatsSection ──────────────────────────────────────────────────────────

function StatsSection({
  stats,
  deathDate,
  t,
}: {
  stats: LifeStats;
  deathDate: Dayjs | null;
  t: Translations;
}) {
  return (
    <Paper
      elevation={0}
      variant="outlined"
      role="region"
      aria-label={t.a11y.statistics}
      sx={{ p: 2, mb: 3 }}
    >
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={4}>
          <StatItem label={t.stats.yearsLived} value={stats.yearsLived} />
        </Grid>
        {deathDate && (
          <Grid item xs={12} sm={6} md={4}>
            <StatItem label={t.stats.yearsLeft} value={stats.yearsLeft} />
          </Grid>
        )}
        {deathDate && (
          <Grid item xs={12} md={4}>
            <Box sx={{ p: 1 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {t.stats.progressPercent}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Box sx={{ width: '100%', mr: 1 }}>
                  <LinearProgress
                    variant="determinate"
                    value={Number(stats.progress)}
                    aria-label={t.stats.progressPercent}
                    sx={{ height: 10, borderRadius: 5 }}
                  />
                </Box>
                <Box sx={{ minWidth: 35 }}>
                  <Typography variant="body2" color="text.secondary">
                    {stats.progress}%
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        )}
      </Grid>
    </Paper>
  );
}

// ── Main component ────────────────────────────────────────────────────────

const LifeCalendar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { language, setLanguage } = useLanguage();

  const {
    birthDate,
    deathDate,
    birthDateError,
    deathDateError,
    stats,
    weekGrid,
    handleBirthDateChange,
    handleDeathDateChange,
    t,
  } = useLifeCalendarState();

  const { override: colorMode, setOverride: setColorMode } = useColorMode();
  const { events, addEvent, deleteEvent, replaceEvents } = useEvents();
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [snackbar, setSnackbar] = React.useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    exportToJSON({
      birthDate: birthDate.format('YYYY-MM-DD'),
      deathDate: deathDate ? deathDate.format('YYYY-MM-DD') : null,
      events,
    });
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await importFromJSON(file);
      handleBirthDateChange(dayjs(data.birthDate));
      if (data.deathDate) handleDeathDateChange(dayjs(data.deathDate));
      replaceEvents(data.events);
      setSnackbar({ open: true, message: t.importResult.success, severity: 'success' });
    } catch (err) {
      const message = err instanceof ImportError ? t.importErrors[err.code] : t.importResult.failed;
      setSnackbar({ open: true, message, severity: 'error' });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const colorModeIcon = colorMode === 'dark'
    ? <DarkModeIcon />
    : colorMode === 'light'
      ? <LightModeIcon />
      : <SettingsBrightnessIcon />;

  const nextColorMode = colorMode === 'system' ? 'dark' : colorMode === 'dark' ? 'light' : 'system';

  const primaryLight = theme.palette.primary.light;

  // Year rows derived from pre-computed weekGrid
  const yearRows = useMemo(() => {
    if (!birthDate || birthDateError) return [];
    return weekGrid.map((weekStates, yearOffset) => ({
      year: birthDate.year() + yearOffset,
      age: yearOffset,
      weekStates,
    }));
  }, [weekGrid, birthDate, birthDateError]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ mb: 1 }}>
        {t.title}
      </Typography>
      <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 4, color: 'text.secondary' }}>
        {t.subtitle}
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        {t.description}
      </Typography>

      <Box
        sx={{ backgroundColor: 'background.paper', borderRadius: 1, boxShadow: 1, overflow: 'hidden' }}
      >
        <Box sx={{ p: 2, maxWidth: '100%', overflow: 'auto' }}>
          {/* Controls row */}
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <DatePicker
              label={t.birthDate}
              value={birthDate}
              onChange={handleBirthDateChange}
              format="DD.MM.YYYY"
              slotProps={{
                textField: {
                  size: 'small',
                  sx: {
                    width: 150,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: birthDateError ? 'error.main' : 'inherit' },
                      '&:hover fieldset': { borderColor: birthDateError ? 'error.main' : 'inherit' },
                    },
                  },
                  error: !!birthDateError,
                },
              }}
            />
            <DatePicker
              label={t.deathDate}
              value={deathDate}
              onChange={handleDeathDateChange}
              format="DD.MM.YYYY"
              slotProps={{
                textField: {
                  size: 'small',
                  sx: {
                    width: 150,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: deathDateError ? 'error.main' : 'inherit' },
                      '&:hover fieldset': { borderColor: deathDateError ? 'error.main' : 'inherit' },
                    },
                  },
                  error: !!deathDateError,
                },
              }}
            />
            <LanguageSelector language={language} onLanguageChange={setLanguage} />
            <Tooltip title={`${t.colorMode.label}: ${t.colorMode[colorMode]}`}>
              <IconButton onClick={() => setColorMode(nextColorMode)} size="small">
                {colorModeIcon}
              </IconButton>
            </Tooltip>
            <Button
              variant="outlined"
              size="small"
              startIcon={<EventNoteIcon />}
              onClick={() => setDrawerOpen(true)}
            >
              {t.toolbar.events}{events.length > 0 ? ` (${events.length})` : ''}
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<FileDownloadIcon />}
              onClick={handleExport}
            >
              {t.toolbar.export}
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<FileUploadIcon />}
              onClick={() => fileInputRef.current?.click()}
            >
              {t.toolbar.import}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              style={{ display: 'none' }}
              onChange={handleImport}
            />
          </Stack>

          <EventDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            events={events}
            onAddEvent={addEvent}
            onDeleteEvent={deleteEvent}
          />

          {/* Stats */}
          {stats && <StatsSection stats={stats} deathDate={deathDate} t={t} />}

          {/* Season labels */}
          <Box
            sx={{
              display: 'flex',
              ml: isMobile ? '40px' : '60px',
              mr: isMobile ? '40px' : '60px',
              mb: 2,
              gap: 1,
            }}
          >
            <Grid container spacing={0.5}>
              {[t.seasons.winter, t.seasons.spring, t.seasons.summer, t.seasons.autumn].map(
                (season) => (
                  <Grid item xs={3} key={season}>
                    <SeasonDivider label={season} />
                  </Grid>
                )
              )}
            </Grid>
          </Box>

          {/* Calendar grid */}
          <Box
            role="grid"
            aria-label={t.a11y.calendar}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              maxWidth: '100%',
              overflow: 'auto',
            }}
          >
            {yearRows.map(({ year, age, weekStates }) => (
              <YearRow
                key={year}
                year={year}
                age={age}
                weekStates={weekStates}
                color={primaryLight}
                isMobile={isMobile}
                livedLabel={t.a11y.livedWeek}
                futureLabel={t.a11y.futureWeek}
              />
            ))}
          </Box>
        </Box>
      </Box>
      <Typography
        component="footer"
        variant="caption"
        color="text.secondary"
        sx={{ display: 'block', mt: 3, textAlign: 'center' }}
      >
        <Link
          href="https://github.com/suenot/lifetime/blob/master/CHANGELOG.md"
          target="_blank"
          rel="noopener noreferrer"
          color="inherit"
          underline="hover"
        >
          v{pkg.version}
        </Link>
      </Typography>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar((s) => ({ ...s, open: false }))}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default LifeCalendar;
