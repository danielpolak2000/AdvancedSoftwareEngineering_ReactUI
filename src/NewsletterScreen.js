import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  Autocomplete,
} from '@mui/material';

const tagOptions = ['Mitglied Förderverein', 'Mitglied Frauenhaus', 'Ehrenmitglied', 'Tag'];

export default function NewsletterScreen() {
  return (
    <Card elevation={0} sx={{ borderRadius: 3, boxShadow: 2, maxWidth: 1100, mx: 'auto' }}>
      <CardContent>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Newsletter versenden</Typography>
        <Grid container spacing={4}>
          {/* Linke Seite: Betreff & Inhalt */}
          <Grid item xs={12} md={7}>
            <TextField label="Betreff" fullWidth size="medium" sx={{ mb: 3 }} />
            <TextField label="Inhalt" fullWidth multiline minRows={10} sx={{ mb: 3 }} />
          </Grid>
          {/* Rechte Seite: Empfänger */}
          <Grid item xs={12} md={5}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Empfänger</Typography>
            <FormControlLabel control={<Checkbox />} label="Frauenhaus" sx={{ mb: 1 }} />
            <FormControlLabel control={<Checkbox />} label="Förderverein" sx={{ mb: 2 }} />
            <Autocomplete
              multiple
              options={tagOptions}
              getOptionLabel={(option) => option}
              renderInput={(params) => <TextField {...params} label="Tags auswählen" size="small" />}
              sx={{ mb: 3 }}
            />
            <Button variant="contained" color="primary" size="large" fullWidth sx={{ mt: 2, py: 1.5, fontWeight: 600 }}>
              Newsletter senden
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
} 