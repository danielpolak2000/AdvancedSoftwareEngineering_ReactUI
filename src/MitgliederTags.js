import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Fab,
  Tooltip,
  Button,
} from '@mui/material';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const tags = [
  { id: 1, name: 'Mitglied Förderverein' },
  { id: 2, name: 'Mitglied Frauenhaus' },
  { id: 3, name: 'Ehrenmitglied' },
  { id: 4, name: 'Tag' }
];
const tagColumns = [
  { field: 'name', headerName: 'Stichwort', flex: 1 },
  {
    field: 'actions',
    type: 'actions',
    width: 80,
    getActions: (params) => [
      <GridActionsCellItem icon={<EditIcon color="primary" />} label="Bearbeiten" onClick={() => {}} />,
      <GridActionsCellItem icon={<DeleteIcon color="error" />} label="Löschen" onClick={() => {}} />,
    ],
  },
];
const mitglieder = [
  { id: 1234, anrede: 'Herr', vorname: 'Max', name: 'Mustermann' },
  { id: 2345, anrede: 'Frau', vorname: 'Erika', name: 'Musterfrau' },
];
const mitgliederColumns = [
  { field: 'id', headerName: 'Mitglied', width: 100 },
  { field: 'anrede', headerName: 'Anrede', width: 100 },
  { field: 'vorname', headerName: 'Vorname', width: 120 },
  { field: 'name', headerName: 'Name', width: 140 },
];

export default function MitgliederTags() {
  return (
    <Card elevation={0} sx={{ borderRadius: 3, boxShadow: 2 }}>
      <CardContent>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Tags verwalten</Typography>
        <Grid container spacing={4}>
          {/* Linkes Panel: Tag-Liste */}
          <Grid item xs={12} md={5}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <TextField size="small" label="Tag suchen" variant="outlined" sx={{ flex: 1, mr: 2 }} />
              <Tooltip title="Tag hinzufügen">
                <Fab color="primary" size="small" sx={{ boxShadow: 2 }}>
                  <AddIcon />
                </Fab>
              </Tooltip>
            </Box>
            <Box sx={{ height: 340, width: '100%' }}>
              <DataGrid
                rows={tags}
                columns={tagColumns}
                pageSize={5}
                rowsPerPageOptions={[5, 10]}
                checkboxSelection
                disableSelectionOnClick
                sx={{ bgcolor: 'background.paper', borderRadius: 2 }}
              />
            </Box>
            <Button fullWidth variant="outlined" sx={{ mt: 2 }}>Tag zusammenfassen</Button>
          </Grid>
          {/* Rechtes Panel: Tag-Details */}
          <Grid item xs={12} md={7}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Details Tag</Typography>
            <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
              <Grid item xs={12} sm={3} md={2.5}>
                <Typography sx={{ fontWeight: 500 }}>Bezeichnung</Typography>
              </Grid>
              <Grid item xs={12} sm={9} md={9.5}>
                <TextField size="small" disabled fullWidth sx={{ maxWidth: 260 }} />
              </Grid>
            </Grid>
            <Typography sx={{ fontWeight: 500, mb: 1 }}>Mitgliederzuordnung</Typography>
            <Box sx={{ height: 220, width: '100%' }}>
              <DataGrid
                rows={mitglieder}
                columns={mitgliederColumns}
                pageSize={5}
                rowsPerPageOptions={[5, 10]}
                checkboxSelection
                disableSelectionOnClick
                sx={{ bgcolor: 'background.paper', borderRadius: 2 }}
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Button variant="contained" color="primary">Mitglieder hinzufügen</Button>
              <Button variant="outlined" color="error">Mitglieder entfernen</Button>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
} 