import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Fab,
  Tooltip,
  Autocomplete,
} from '@mui/material';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';


const rows = [
  { id: 1, anrede: 'Frau', vorname: 'Hannah', name: 'Meier', frauenhaus: 'Ja', foerderverein: 'Nein', email: 'Hannah.meier@web.de', stichwoerter: 'Mitglied Förderverein' },
  { id: 2, anrede: 'Herr', vorname: 'Peter', name: 'Muster', frauenhaus: 'Nein', foerderverein: 'Ja', email: 'Peter.mustergmx.de', stichwoerter: 'Ehrenmitglied' },
];

const columns = [
  { field: 'id', headerName: 'Mitglied', width: 90 },
  { field: 'anrede', headerName: 'Anrede', width: 100 },
  { field: 'vorname', headerName: 'Vorname', width: 120 },
  { field: 'name', headerName: 'Name', width: 140 },
  { field: 'frauenhaus', headerName: 'Frauenhaus', width: 110 },
  { field: 'foerderverein', headerName: 'Förderverein', width: 120 },
  { field: 'email', headerName: 'Email', width: 180 },
  { field: 'stichwoerter', headerName: 'Stichwörter', width: 180 },
  {
    field: 'actions',
    type: 'actions',
    width: 100,
    getActions: (params) => [
      <GridActionsCellItem icon={<EditIcon color="primary" />} label="Bearbeiten" onClick={() => {}} />,
      <GridActionsCellItem icon={<DeleteIcon color="error" />} label="Löschen" onClick={() => {}} />,
    ],
  },
];

const stichwortOptions = ['Mitglied Förderverein', 'Mitglied Frauenhaus', 'Ehrenmitglied', 'Tag'];

export default function MitgliederUebersicht() {
  const navigate = useNavigate();
  return (
    <Card elevation={0} sx={{ borderRadius: 3, boxShadow: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>Mitgliederübersicht</Typography>
          <Tooltip title="Mitglied hinzufügen">
            <Fab color="primary" size="medium" sx={{ boxShadow: 2 }} onClick={() => navigate('/mitglieder/neues')}>
              <AddIcon />
            </Fab>
          </Tooltip>
        </Box>
        <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={12} md={4}>
            <TextField fullWidth size="small" label="Suche (Name, Email, Mitgliedsnummer)" variant="outlined" />
          </Grid>
          <Grid item xs={12} md={4}>
            <Autocomplete
              multiple
              options={stichwortOptions}
              getOptionLabel={(option) => option}
              renderInput={(params) => <TextField {...params} label="Stichwörter filtern" size="small" variant="outlined" />}
            />
          </Grid>
        </Grid>
        <Box sx={{ height: 420, width: '100%' }}>
          <DataGrid
            rows={rows}
            columns={columns}
            pageSize={5}
            rowsPerPageOptions={[5, 10]}
            checkboxSelection
            disableSelectionOnClick
            sx={{ bgcolor: 'background.paper', borderRadius: 2 }}
          />
        </Box>
      </CardContent>
    </Card>
  );
} 