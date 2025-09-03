import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Tabs,
  Tab,
  Fab,
  Tooltip,
} from '@mui/material';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const data = {
  anrede: [
    { id: 1, name: 'Familie' },
    { id: 2, name: 'Firma' },
    { id: 3, name: 'Frau' },
    { id: 4, name: 'Frau u. Herr' },
    { id: 5, name: 'Herr' },
  ],
  status: [
    { id: 1, name: 'Abgeschlossen' },
    { id: 2, name: 'Bezahlt' },
    { id: 3, name: 'Offen' },
    { id: 4, name: 'Verzug' },
  ],
  verein: [
    { id: 1, name: 'Förderverein' },
    { id: 2, name: 'Frauenhaus' },
  ],
  spendenart: [
    { id: 1, art: 'Dauerspende', typ: 'Geldspende dauer' },
    { id: 2, art: 'Projektförderung', typ: 'Geldspende einmalig' },
    { id: 3, art: 'Geburtstag Lothar Mark', typ: 'Geldspende einmalig' },
    { id: 4, art: 'Kondulenz Kleiner', typ: 'Geldspende einmalig' },
    { id: 5, art: 'Mitgliedsbeitrag', typ: 'Mitgliedsbeitrag' },
    { id: 6, art: 'Sachspende', typ: 'Sachspende' },
  ],
  gericht: [
    { id: 1, gericht: '1', name: 'Amtsgericht Mannheim', str: 'xx', plz: 'xx', ort: 'xx' },
    { id: 2, gericht: '2', name: 'Landgericht Mannheim', str: 'xx', plz: 'xx', ort: 'xx' },
  ],
};

const columns = {
  anrede: [
    { field: 'name', headerName: 'Anrede', flex: 1 },
    {
      field: 'actions', type: 'actions', width: 80,
      getActions: (params) => [
        <GridActionsCellItem icon={<EditIcon color="primary" />} label="Bearbeiten" onClick={() => {}} />,
        <GridActionsCellItem icon={<DeleteIcon color="error" />} label="Löschen" onClick={() => {}} />,
      ],
    },
  ],
  status: [
    { field: 'name', headerName: 'Status', flex: 1 },
    {
      field: 'actions', type: 'actions', width: 80,
      getActions: (params) => [
        <GridActionsCellItem icon={<EditIcon color="primary" />} label="Bearbeiten" onClick={() => {}} />,
        <GridActionsCellItem icon={<DeleteIcon color="error" />} label="Löschen" onClick={() => {}} />,
      ],
    },
  ],
  verein: [
    { field: 'name', headerName: 'Verein', flex: 1 },
    {
      field: 'actions', type: 'actions', width: 80,
      getActions: (params) => [
        <GridActionsCellItem icon={<EditIcon color="primary" />} label="Bearbeiten" onClick={() => {}} />,
        <GridActionsCellItem icon={<DeleteIcon color="error" />} label="Löschen" onClick={() => {}} />,
      ],
    },
  ],
  spendenart: [
    { field: 'art', headerName: 'Spendenart', flex: 1 },
    { field: 'typ', headerName: 'Spendenty', flex: 1 },
    {
      field: 'actions', type: 'actions', width: 80,
      getActions: (params) => [
        <GridActionsCellItem icon={<EditIcon color="primary" />} label="Bearbeiten" onClick={() => {}} />,
        <GridActionsCellItem icon={<DeleteIcon color="error" />} label="Löschen" onClick={() => {}} />,
      ],
    },
  ],
  gericht: [
    { field: 'gericht', headerName: 'Gericht', width: 80 },
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'str', headerName: 'Straße', width: 100 },
    { field: 'plz', headerName: 'PLZ', width: 80 },
    { field: 'ort', headerName: 'Ort', width: 100 },
    {
      field: 'actions', type: 'actions', width: 80,
      getActions: (params) => [
        <GridActionsCellItem icon={<EditIcon color="primary" />} label="Bearbeiten" onClick={() => {}} />,
        <GridActionsCellItem icon={<DeleteIcon color="error" />} label="Löschen" onClick={() => {}} />,
      ],
    },
  ],
};

const tabLabels = [
  { key: 'anrede', label: 'Anrede' },
  { key: 'status', label: 'Bußgeldstatus' },
  { key: 'verein', label: 'Verein' },
  { key: 'spendenart', label: 'Spendenart' },
  { key: 'gericht', label: 'Gericht' },
];

export default function AdminStammdatenScreen() {
  const [tab, setTab] = useState('anrede');
  return (
    <Card elevation={0} sx={{ borderRadius: 3, boxShadow: 2 }}>
      <CardContent>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Stammdaten verwalten</Typography>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
          {tabLabels.map(t => <Tab key={t.key} value={t.key} label={t.label} />)}
        </Tabs>
        <Box sx={{ position: 'relative' }}>
          <Box sx={{ height: 340, width: '100%' }}>
            <DataGrid
              rows={data[tab]}
              columns={columns[tab]}
              pageSize={5}
              rowsPerPageOptions={[5, 10]}
              disableSelectionOnClick
              sx={{ bgcolor: 'background.paper', borderRadius: 2 }}
            />
          </Box>
          <Tooltip title="Hinzufügen">
            <Fab color="primary" size="medium" sx={{ position: 'absolute', bottom: 16, right: 16, boxShadow: 2 }}>
              <AddIcon />
            </Fab>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  );
} 