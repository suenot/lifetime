'use client';

import React, { useState } from 'react';
import {
  Box,
  Drawer,
  Tab,
  Tabs,
  Typography,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { EventForm } from './EventForm';
import { EventList } from './EventList';
import type { LifeEvent } from '../../types';
import { useTranslations } from '../../contexts/LanguageContext';

interface EventDrawerProps {
  open: boolean;
  onClose: () => void;
  events: LifeEvent[];
  onAddEvent: (event: Omit<LifeEvent, 'id'>) => void;
  onDeleteEvent: (id: string) => void;
}

export function EventDrawer({ open, onClose, events, onAddEvent, onDeleteEvent }: EventDrawerProps) {
  const [tab, setTab] = useState(0);
  const t = useTranslations();

  const handleAddEvent = (event: Omit<LifeEvent, 'id'>) => {
    onAddEvent(event);
    setTab(0); // Switch to list after adding
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: { xs: '100%', sm: 380 } } }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', px: 2, pt: 2, pb: 1 }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {t.events.title}
        </Typography>
        <IconButton onClick={onClose} size="small" aria-label={t.events.close}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Tabs value={tab} onChange={(_, val) => setTab(val)} sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
        <Tab label={`${t.events.list} (${events.length})`} />
        <Tab label={t.events.addNew} />
      </Tabs>

      <Box sx={{ flex: 1, overflow: 'auto' }}>
        {tab === 0 && <EventList events={events} onDelete={onDeleteEvent} />}
        {tab === 1 && <EventForm onSave={handleAddEvent} onCancel={() => setTab(0)} />}
      </Box>
    </Drawer>
  );
}
