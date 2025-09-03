import React, { useState } from 'react';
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
  Chip,
} from '@mui/material';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';


// Dummy-Daten
const rows = [
  { id: 1, bussgeldId: 'BG-1', aktenzeichen: 'A-123', status: 'Bezahlt', betrag: 150, bezahlt: 150 },
  { id: 2, bussgeldId: 'BG-2', aktenzeichen: 'A-456', status: 'Offen', betrag: 200, bezahlt: 0 },
];
const columns = [
  { field: 'bussgeldId', headerName: 'Bußgeld-ID', width: 120 },
  { field: 'aktenzeichen', headerName: 'Aktenzeichen', width: 140 },
  {
    field: 'status',
    headerName: 'Status',
    width: 50,
    renderCell: (params) => (
      <Chip
        label={params.value}
        color={
          params.value === 'Bezahlt' ? 'success'
            : params.value === 'Offen' ? 'warning'
            : 'default'
        }
        size="small"
      />
    ),
  },
  { field: 'betrag', headerName: 'Betrag (€)', width: 120 },
  { field: 'bezahlt', headerName: 'Bezahlter Betrag', width: 140 },
  {
    field: 'actions',
    type: 'actions',
    width: 50,
    getActions: (params) => [
      <GridActionsCellItem icon={<EditIcon color="primary" />} label="Bearbeiten" onClick={() => {}} key="edit" />,  
      <GridActionsCellItem icon={<DeleteIcon color="error" />} label="Löschen" onClick={() => {}} key="delete" />,
    ],
  },
];

const donationsRows = [
  { id: 1, datum: '2024-01-15', verein: 'Frauenhaus', betrag: 100, spendenart: 'Bußgeld', zahlungspflichtiger: 'Mustermann' },
  { id: 2, datum: '2024-02-20', verein: 'Förderverein', betrag:  50, spendenart: 'Bußgeld', zahlungspflichtiger: 'Musterfrau' },
  { id: 3, datum: '2024-03-05', verein: 'Frauenhaus', betrag: 200, spendenart: 'Bußgeld', zahlungspflichtiger: 'Mustermann' },
];
const donationsColumns = [
  { field: 'datum',      headerName: 'Datum',       flex: 1, minWidth: 110 },
  { field: 'verein',     headerName: 'Verein',      flex: 1, minWidth: 130 },
  { field: 'betrag',     headerName: 'Betrag (€)',  flex: 1, minWidth: 110 },
  { field: 'spendenart', headerName: 'Spendenart',  flex: 1, minWidth: 150 },
  { field: 'zahlungspflichtiger',  headerName: 'Zahlungspflichtiger',   flex: 1, minWidth: 160 },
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

export default function BussgelderScreen() {
  const fields1 = [
    'Bußgeld-ID',
    'Name',
    'Vorname',
    'Aktenzeichen',
    'Gericht',
    'Gerichtsname'
  ];

  const fields2 = [
    'Verein',
    'Betrag',
    'Bezahlter Betrag',
    'Status',
    'Fälligkeitsdatum',
  ];
  const [donations, setDonations] = useState(donationsRows);

 

  return (
    <Card
      elevation={0}
      sx={{
        width: '100%',
        borderRadius: 3,
        boxShadow: 2,
      }}
    >
      <CardContent>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          Bußgelder
        </Typography>
        <Grid container spacing={4}>
          {/* Linkes Panel: Bußgeld-Liste */}
          <Grid item xs={12} md={7}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2,
              }}
            >
              <TextField
                size="small"
                label="Suche (ID, Aktenzeichen, Status)"
                variant="outlined"
                sx={{ flex: 1, mr: 2 }}
              />
              <Tooltip title="Bußgeld hinzufügen">
                <Fab color="primary" size="medium" sx={{ boxShadow: 2 }}>
                  <AddIcon />
                </Fab>
              </Tooltip>
            </Box>
            <Box sx={{ height: 340, width: '100%' }}>
              <DataGrid
                rows={rows}
                columns={columns}
                pageSize={5}
                rowsPerPageOptions={[5, 10]}
                checkboxSelection
                disableSelectionOnClick
                sx={{
                  bgcolor: 'background.paper',
                  borderRadius: 2,
                  width: '100%',
                }}
              />
            </Box>
          </Grid>
  
          {/* Rechtes Panel: Details & Zahlungseingänge nebeneinander */}
          <Grid item xs={12} md={5}>
            <Grid container spacing={4}>
              {/* Details */}
              <Grid item xs={12} md={6}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Details
                </Typography>
                <Grid container spacing={2}>
                  {fields1.map((label) => (
                    <Grid item xs={12} sm={6} key={label}>
                      <Typography sx={{ fontWeight: 500, mb: 0.5 }}>
                        {label}
                      </Typography>
                      <TextField size="small" />
                    </Grid>
                  ))}
                </Grid>
                <Grid container spacing={2}>
                  {fields2.map((label) => (
                    <Grid item xs={12} sm={6} key={label}>
                      <Typography sx={{ fontWeight: 500, mb: 0.5 }}>
                        {label}
                      </Typography>
                      <TextField size="small" />
                    </Grid>
                  ))}
                </Grid>
              </Grid>
  
              {/* Zahlungseingänge */}
              <Grid item xs={12} md={6}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Zahlungseingänge
                </Typography>
                <Box sx={{ height: 250, width: '100%', mb: 2 }}>
                  <DataGrid
                    rows={donations}
                    columns={donationsColumns}
                    pageSize={5}
                    rowsPerPageOptions={[5]}
                    checkboxSelection
                    disableSelectionOnClick
                    sx={{
                      bgcolor: 'background.paper',
                      borderRadius: 2,
                      '& .MuiDataGrid-columnHeaders': { fontWeight: 600 },
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
  
            {/* Save / Cancel Buttons */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
              <Button variant="contained" color="primary" sx={{ mr: 2 }}>
                Speichern
              </Button>
              <Button variant="outlined">Abbrechen</Button>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}  