import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  TextField,
  Checkbox,
  Button,
  Card,
  CardContent,
  Stack,
  FormControlLabel,
} from '@mui/material';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';

// Dummy-Daten für Stichworte und Spenden
const tagsRows = [
  { id: 1, tag: 'Mitglied Frauenhaus', assigned: true },
  { id: 2, tag: 'Mitglied Förderverein', assigned: false },
  { id: 3, tag: 'Ehrenmitglied', assigned: true },
  { id: 3, tag: 'Tag', assigned: false },
];
const tagsColumns = [
  { field: 'tag', headerName: 'Stichwort', flex: 1, minWidth: 150 },
  {
    field: 'assigned',
    headerName: 'Zugeordnet',
    width: 130,
    renderCell: (params) => (
      <Checkbox checked={params.value} color="primary" />
    ),
    sortable: false,
    filterable: false,
  },
  {
    field: 'actions',
    type: 'actions',
    headerName: 'Aktionen',
    width: 100,
    getActions: (params) => [
      <GridActionsCellItem icon={<EditIcon color="primary" />} label="Bearbeiten" onClick={() => {}} key="edit" />,
      <GridActionsCellItem icon={<DeleteIcon color="error" />} label="Löschen" onClick={() => {}} key="delete" />,  
    ],
  },
];

const donationsRows = [
  { id: 1, spende: 'Mitgliedsbeitrag', datum: '2024-01-15', verein: 'Frauenhaus', betrag: 100, spendenart: 'Monatsbeitrag', bemerkung: 'regelmäßig' },
  { id: 2, spende: 'Einmalspende',   datum: '2024-02-20', verein: 'Förderverein', betrag:  50, spendenart: 'Projektförderung', bemerkung: 'für Sommerfest' },
  { id: 3, spende: 'Zuwendung',       datum: '2024-03-05', verein: 'Frauenhaus', betrag: 200, spendenart: 'Sonderprojekt',     bemerkung: 'zweckgebunden' },
];
const donationsColumns = [
  { field: 'spende',     headerName: 'Spende',      flex: 1, minWidth: 130 },
  { field: 'datum',      headerName: 'Datum',       flex: 1, minWidth: 110 },
  { field: 'verein',     headerName: 'Verein',      flex: 1, minWidth: 130 },
  { field: 'betrag',     headerName: 'Betrag (€)',  flex: 1, minWidth: 110 },
  { field: 'spendenart', headerName: 'Spendenart',  flex: 1, minWidth: 150 },
  { field: 'bemerkung',  headerName: 'Bemerkung',   flex: 1, minWidth: 160 },
  {
    field: 'actions',
    type: 'actions',
    headerName: 'Aktionen',
    width: 100,
    getActions: (params) => [
      <GridActionsCellItem icon={<EditIcon color="primary" />}    label="Bearbeiten" onClick={() => {}} key="edit" />,
      <GridActionsCellItem icon={<DeleteIcon color="error" />}   label="Löschen"   onClick={() => {}} key="delete" />,
    ],
  },
];

export default function MitgliedDetailansicht() {
  const navigate = useNavigate();
  const [tags, setTags] = useState(tagsRows);
  const [donations, setDonations] = useState(donationsRows);

  return (
    <Card elevation={0} sx={{ borderRadius: 3, boxShadow: 2, maxWidth: 1100, mx: 'auto' }}>
      <CardContent>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          Mitglied – Detailansicht
        </Typography>

        {/* Stammdaten & Kontaktdaten */}
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Stammdaten
            </Typography>
            <Stack spacing={2}>
              <TextField label="Mitglied" size="small" fullWidth  />
              <TextField label="Anrede" size="small" fullWidth  />
              <TextField label="Vorname" size="small" fullWidth  />
              <TextField label="Name" size="small" fullWidth  />
              <Box>
                <FormControlLabel control={<Checkbox  />} label="Frauenhaus" />
                <FormControlLabel control={<Checkbox  />} label="Förderverein" />
              </Box>
            </Stack>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Kontaktdaten
            </Typography>
            <Stack spacing={2}>
              <TextField label="Straße" size="small" fullWidth  />
              <TextField label="PLZ" size="small" fullWidth  />
              <TextField label="Ort" size="small" fullWidth  />
              <TextField label="Telefon" size="small" fullWidth  />
              <TextField label="Mobiltelefon" size="small" fullWidth  />
              <TextField label="Fax" size="small" fullWidth  />
              <TextField label="Email" size="small" fullWidth  />
              <TextField label="Briefanrede" size="small" fullWidth  />
            </Stack>
          </Grid>
        </Grid>

        {/* Bemerkungen & Stichworte */}
        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Bemerkungen
            </Typography>
            <TextField multiline minRows={4} fullWidth disabled />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Tags
            </Typography>
            <Box sx={{ height: 250, width: '100%' }}>
              <DataGrid
                rows={tags}
                columns={tagsColumns}
                pageSize={5}
                rowsPerPageOptions={[5]}
                disableSelectionOnClick
                sx={{ '& .MuiDataGrid-columnHeaders': { fontWeight: 600 } }}
              />
            </Box>
          </Grid>
        </Grid>

        {/* Spenden */}
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
            Spenden
          </Typography>
          <Box sx={{ height: 250, width: '100%', mb: 2 }}>
            <DataGrid
              rows={donations}
              columns={donationsColumns}
              pageSize={5}
              rowsPerPageOptions={[5]}
              disableSelectionOnClick
              sx={{ '& .MuiDataGrid-columnHeaders': { fontWeight: 600 } }}
            />
          </Box>
          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <Button variant="contained" color="primary">
              Hinzufügen
            </Button>
            <Button variant="outlined">
              Bearbeiten
            </Button>
            <Button variant="outlined" color="error">
              Löschen
            </Button>
          </Stack>
        </Box>

        {/* Save/Cancel */}
        <Stack direction="row" spacing={2} sx={{ mt: 5, justifyContent: 'flex-end' }}>
          <Button variant="contained" color="primary">
            Speichern
          </Button>
          <Button variant="outlined" onClick={() => navigate('/mitglieder')}>
            Abbrechen
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}