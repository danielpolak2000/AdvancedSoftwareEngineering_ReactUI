import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Select,
  MenuItem,
  Fab,
  Tooltip,
  Menu,
} from '@mui/material';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const initialRows = [
  { id: 1, art: 'Spende', zuordnung: '123', betrag: 1000, datum: '2024-01-01', zahlungspflichtiger: 'Meier', verein: 'Frauenhaus', spendenart: 'Mitgliedsbeitrag' },
  { id: 2, art: 'Bußgeld', zuordnung: 'BG-1', betrag: 150,  datum: '2024-01-02', zahlungspflichtiger: 'Muster', verein: 'Förderverein', spendenart: '' },
];

const columns = [
  { field: 'art', headerName: 'Art', width: 110 },
  { field: 'zuordnung', headerName: 'Zuordnung', width: 120 },
  { field: 'betrag', headerName: 'Betrag (€)', width: 120 },
  { field: 'datum', headerName: 'Datum', width: 120 },
  { field: 'zahlungspflichtiger', headerName: 'Zahlungspflichtiger', width: 160 },
  { field: 'verein', headerName: 'Verein', width: 140 },
  { field: 'spendenart', headerName: 'Spendenart', width: 160 },
  {
    field: 'actions',
    type: 'actions',
    width: 100,
    getActions: (params) => [
      <GridActionsCellItem icon={<EditIcon color="primary" />} label="Bearbeiten" onClick={() => {}} key="edit" />, 
      <GridActionsCellItem icon={<DeleteIcon color="error" />} label="Löschen" onClick={() => {}} key="delete" />,
    ],
  },
];

export default function ZahlungseingaengeScreen() {
  const [rows] = useState(initialRows);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleAddClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);

  return (
    <Card elevation={0} sx={{ borderRadius: 3, boxShadow: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>Zahlungseingänge</Typography>
          <Box>
            <Tooltip title="Optionen">
              <Fab color="primary" size="medium" onClick={handleAddClick} sx={{ boxShadow: 2 }}>
                <AddIcon />
              </Fab>
            </Tooltip>
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top',    horizontal: 'right' }}
            >
              <MenuItem onClick={() => { handleMenuClose(); /* TODO: Generieren */ }}>
                Spendenübersicht generieren
              </MenuItem>
              <MenuItem onClick={() => { handleMenuClose(); /* TODO: Quittung */ }}>
                Spendenquittung erstellen
              </MenuItem>
              <MenuItem onClick={() => { handleMenuClose(); /* TODO: Details */ }}>
                Details & Bearbeiten
              </MenuItem>
              <MenuItem onClick={() => { handleMenuClose(); /* TODO: Details */ }}>
                Hinzufügen
              </MenuItem>
              <MenuItem onClick={() => { handleMenuClose(); /* TODO: Details */ }}>
                Löschen
              </MenuItem>
            </Menu>
          </Box>
        </Box>

        <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={12} md={4}>
            <TextField fullWidth size="small" label="Suche (Name, Zuordnung, Betrag)" variant="outlined" />
          </Grid>
          <Grid item xs={12} md={3}>
            <Select fullWidth size="small" defaultValue="" displayEmpty>
              <MenuItem value="">Alle Arten</MenuItem>
              <MenuItem value="Spende">Spende</MenuItem>
              <MenuItem value="Bußgeld">Bußgeld</MenuItem>
            </Select>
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
