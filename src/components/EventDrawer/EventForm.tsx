'use client';

import React, { useState } from 'react';
import {
  Box,
  Button,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { Dayjs } from 'dayjs';
import type { LifeEvent, EventType } from '../../types';
import { useTranslations } from '../../contexts/LanguageContext';

const PRESET_COLORS = ['#e53935', '#8e24aa', '#1e88e5', '#43a047', '#fb8c00', '#6d4c41'];

interface EventFormProps {
  onSave: (event: Omit<LifeEvent, 'id'>) => void;
  initialValues?: Partial<LifeEvent>;
  onCancel?: () => void;
}

export function EventForm({ onSave, initialValues, onCancel }: EventFormProps) {
  const t = useTranslations();
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [type, setType] = useState<EventType>(initialValues?.type ?? 'point');
  const [color, setColor] = useState(initialValues?.color ?? PRESET_COLORS[0]);
  const [startDate, setStartDate] = useState<Dayjs | null>(
    initialValues?.startDate ? dayjs(initialValues.startDate) : null
  );
  const [endDate, setEndDate] = useState<Dayjs | null>(
    initialValues?.endDate ? dayjs(initialValues.endDate) : null
  );
  const [description, setDescription] = useState(initialValues?.description ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !startDate) return;
    onSave({
      type,
      title: title.trim(),
      color,
      startDate: startDate.format('YYYY-MM-DD'),
      endDate: type === 'period' && endDate ? endDate.format('YYYY-MM-DD') : undefined,
      description: description.trim() || undefined,
    });
    // Reset form
    setTitle('');
    setStartDate(null);
    setEndDate(null);
    setDescription('');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 2 }}>
      <Stack spacing={2}>
        <TextField
          label={t.events.name}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          size="small"
          fullWidth
        />

        <Box>
          <Typography variant="caption" color="text.secondary" gutterBottom display="block">
            {t.events.type}
          </Typography>
          <ToggleButtonGroup
            value={type}
            exclusive
            onChange={(_, val) => val && setType(val)}
            size="small"
          >
            <ToggleButton value="point">{t.events.point}</ToggleButton>
            <ToggleButton value="period">{t.events.period}</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <DatePicker
          label={type === 'point' ? t.events.date : t.events.startDate}
          value={startDate}
          onChange={setStartDate}
          format="DD.MM.YYYY"
          slotProps={{ textField: { size: 'small', required: true } }}
        />

        {type === 'period' && (
          <DatePicker
            label={t.events.endDate}
            value={endDate}
            onChange={setEndDate}
            format="DD.MM.YYYY"
            minDate={startDate ?? undefined}
            slotProps={{ textField: { size: 'small' } }}
          />
        )}

        <Box>
          <Typography variant="caption" color="text.secondary" gutterBottom display="block">
            {t.events.color}
          </Typography>
          <Stack direction="row" spacing={1}>
            {PRESET_COLORS.map((c) => (
              <Box
                key={c}
                onClick={() => setColor(c)}
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  backgroundColor: c,
                  cursor: 'pointer',
                  border: color === c ? '3px solid' : '2px solid transparent',
                  borderColor: color === c ? 'text.primary' : 'transparent',
                }}
              />
            ))}
          </Stack>
        </Box>

        <TextField
          label={t.events.description}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          rows={2}
          size="small"
          fullWidth
        />

        <Stack direction="row" spacing={1}>
          <Button type="submit" variant="contained" disabled={!title.trim() || !startDate}>
            {t.events.save}
          </Button>
          {onCancel && (
            <Button variant="outlined" onClick={onCancel}>
              {t.events.cancel}
            </Button>
          )}
        </Stack>
      </Stack>
    </Box>
  );
}
