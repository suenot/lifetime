'use client';

import React from 'react';
import {
  Box,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Typography,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import type { LifeEvent } from '../../types';

interface EventListProps {
  events: LifeEvent[];
  onDelete: (id: string) => void;
}

export function EventList({ events, onDelete }: EventListProps) {
  if (events.length === 0) {
    return (
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          No events yet. Add your first event!
        </Typography>
      </Box>
    );
  }

  return (
    <List dense>
      {events.map((event) => (
        <ListItem
          key={event.id}
          secondaryAction={
            <IconButton edge="end" onClick={() => onDelete(event.id)} size="small">
              <DeleteIcon fontSize="small" />
            </IconButton>
          }
        >
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: event.type === 'period' ? '2px' : '50%',
              backgroundColor: event.color,
              mr: 1.5,
              flexShrink: 0,
            }}
          />
          <ListItemText
            primary={event.title}
            secondary={
              <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                <Chip
                  label={event.type}
                  size="small"
                  sx={{ height: 18, fontSize: '0.65rem' }}
                />
                <Typography variant="caption" color="text.secondary">
                  {event.startDate}
                  {event.endDate ? ` → ${event.endDate}` : ''}
                </Typography>
              </Box>
            }
          />
        </ListItem>
      ))}
    </List>
  );
}
