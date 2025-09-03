import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Collapse,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  ThemeProvider,
  CssBaseline,
  useTheme,
  Tooltip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { ResponsiveBar } from '@nivo/bar';
import { ResponsiveLine } from '@nivo/line';
import { ResponsivePie } from '@nivo/pie';
import { DataGrid } from '@mui/x-data-grid';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import GavelIcon from '@mui/icons-material/Gavel';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import EuroIcon from '@mui/icons-material/Euro';
import EmailIcon from '@mui/icons-material/Email';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { themes } from './theme';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import MitgliederUebersicht from './MitgliederUebersicht';
import MitgliedDetailansicht from './MitgliedDetailansicht';
import MitgliederTags from './MitgliederTags';
import NewsletterScreen from './NewsletterScreen';
import ZahlungseingaengeScreen from './ZahlungseingaengeScreen';
import BussgelderScreen from './BussgelderScreen';
import AdminStammdatenScreen from './AdminStammdatenScreen';
import AdminHilfeScreen from './AdminHilfeScreen';
import { themeNames } from './theme';
import { useMediaQuery } from '@mui/material';
import { Routes, Route, useNavigate } from 'react-router-dom';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PaymentIcon    from '@mui/icons-material/Payment';
import { CardActionArea } from '@mui/material';

const kpiCards = [
  { icon: <GroupIcon fontSize="large" color="primary" />, label: 'Mitglieder', value: 170 },
  { icon: <TrendingUpIcon fontSize="large" color="primary" />, label: 'Zahlungseingänge', value: 678 },
  { icon: <VolunteerActivismIcon fontSize="large" color="primary" />, label: 'Spendenvolumen', value: '3500€' },
  { icon: <GavelIcon fontSize="large" color="primary" />, label: 'Bußgelder', value: '7300€' },
  { icon: <PendingActionsIcon fontSize="large" color="primary" />, label: 'ausstehende Bußgelder', value: '3100€' },
];
const paymentRows = [
  { id: 1, typ: 'Spende', betrag: 300 },
  { id: 2, typ: 'Bußgeld', betrag: 1200 },
  { id: 3, typ: 'Spende', betrag: 500 },
  { id: 4, typ: 'Spende', betrag: 300 },
  { id: 5, typ: 'Bußgeld', betrag: 1200 },
  { id: 6, typ: 'Spende', betrag: 500 },
];
const paymentColumns = [
  { field: 'typ', headerName: 'Typ', width: 120 },
  { field: 'betrag', headerName: 'Betrag (€)', width: 140 },
];

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [themeName, setThemeName] = useState('modernBlue');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const navigate = useNavigate();

  const handleScreenChange = (screen, path) => {
    navigate(path);
    setDrawerOpen(false);
  };

  // Sidebar-Menüstruktur
  const menuItems = [
    { label: 'Dashboard', icon: <DashboardIcon />, screen: 'dashboard', path: '/' },
    { label: 'Mitglieder', icon: <GroupIcon />, children: [
      { label: 'Übersicht', screen: 'mitglieder-uebersicht', path: '/mitglieder' },
      { label: 'Detailansicht', screen: 'mitglied-detail' , path: '/mitglieder/neues'},
      { label: 'Tags', screen: 'mitglieder-tags', path: '/mitglieder/tags' },
    ]},
    { label: 'Zahlungseingänge', icon: <EuroIcon />, children: [
      { label: 'Alle', screen: 'zahlungseingaenge', path: '/zahlungen/alle' },
      { label: 'Bußgelder', screen: 'bussgelder', path: '/zahlungen/bussgelder' },
    ]},
    { label: 'Newsletter', icon: <EmailIcon />, screen: 'newsletter', path: '/newsletter' },
    { label: 'Admin', icon: <AdminPanelSettingsIcon />, children: [
      { label: 'Stammdaten', screen: 'admin-stammdaten', path: '/admin/stammdaten' },
      { label: 'Hilfe', screen: 'admin-hilfe', path: '/admin/hilfe' },
    ]},
  ];

  // Sidebar-Komponente
  const Sidebar = () => (
    <Box sx={{ width: 240, bgcolor: 'background.paper', height: '100vh', borderRight: `1px solid ${theme.palette.divider}`, position: 'fixed', top: 0, left: 0, zIndex: 1200, display: { xs: 'none', md: 'block' } }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <img src="/favicon.ico" alt="Logo" width={32} height={32} />
        <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 1 }}>Frauenhaus</Typography>
      </Box>
      <List>
        {menuItems.map((item, idx) => (
          <React.Fragment key={item.label}>
            <ListItem button onClick={() => {
    setDrawerOpen(false);
    navigate(item.path);
  }} sx={{ mb: 1, borderRadius: 2 }}>
              {item.icon && <Box sx={{ mr: 2 }}>{item.icon}</Box>}
              <ListItemText primary={item.label} />
            </ListItem>
            {item.children && item.children.map(child => (
              <ListItem key={child.label} button onClick={() => handleScreenChange(child.screen, child.path)} sx={{ pl: 6, borderRadius: 2 }}>
                <ListItemText primary={child.label} />
              </ListItem>
            ))}
          </React.Fragment>
        ))}
      </List>
    </Box>
  );

  // Drawer für Mobile
  const MobileDrawer = () => (
    <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
      <Box sx={{ width: 240, bgcolor: 'background.paper', height: '100vh' }}>
        <Sidebar />
      </Box>
    </Drawer>
  );

  const barChartData = [
    { monat: 'Jan', Spenden: 1200, Bußgelder: 800 },
    { monat: 'Feb', Spenden: 2100, Bußgelder: 1200 },
    { monat: 'Mär', Spenden: 900, Bußgelder: 1500 },
    { monat: 'Apr', Spenden: 1600, Bußgelder: 1100 },
    { monat: 'Mai', Spenden: 2000, Bußgelder: 1700 },
  ];
  const lineChartData = [
    {
      id: 'Bußgelder',
      color: 'hsl(15, 70%, 50%)',
      data: [
        { x: 'Jan', y: 800 },
        { x: 'Feb', y: 1200 },
        { x: 'Mär', y: 1500 },
        { x: 'Apr', y: 1100 },
        { x: 'Mai', y: 1700 },
      ],
    },
    {
      id: 'Spenden',
      color: 'hsl(205, 70%, 50%)',
      data: [
        { x: 'Jan', y: 1200 },
        { x: 'Feb', y: 2100 },
        { x: 'Mär', y: 900 },
        { x: 'Apr', y: 1600 },
        { x: 'Mai', y: 2000 },
      ],
    },
  ];
  const pieChartData = [
    { id: 'Spenden', label: 'Spenden', value: 3500, color: 'hsl(205, 70%, 50%)' },
    { id: 'Bußgelder', label: 'Bußgelder', value: 7300, color: 'hsl(15, 70%, 50%)' },
  ];

  return (
    <ThemeProvider theme={themes[themeName]}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
        {!isMobile && <Sidebar />}
        <Box sx={{ flex: 1, ml: { md: 30 }, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* AppBar */}
          <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'background.paper', color: 'text.primary', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', zIndex: 1300 }}>
            <Toolbar>
              {isMobile && (
                <IconButton edge="start" color="inherit" onClick={() => setDrawerOpen(true)} sx={{ mr: 2 }}>
                  <MenuIcon sx={{ fontSize: 32 }} />
                </IconButton>
              )}
              <Typography variant="h5" sx={{ fontWeight: 700, flexGrow: 1, letterSpacing: '-1px' }}>
              </Typography>
              <FormControl size="small" sx={{ minWidth: 120, mr: 2 }}>
                <InputLabel id="theme-select-label">Theme</InputLabel>
                <Select
                  labelId="theme-select-label"
                  value={themeName}
                  label="Theme"
                  onChange={e => setThemeName(e.target.value)}
                >
                  {themeNames.map(name => (
                    <MenuItem key={name} value={name}>{name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Tooltip title="Hilfe & FAQ">
                <IconButton color="inherit" onClick={() => navigate('/admin/hilfe')} >
                  <HelpOutlineIcon sx={{ fontSize: 32 }} />
                </IconButton>
              </Tooltip>
            </Toolbar>
          </AppBar>
          {isMobile && <MobileDrawer />}
          {/* Content-Bereich */}
          <Box sx={{ flex: 1, p: { xs: 1, md: 4 }, bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)' }}>
            {/* Hier werden die Screens wie gehabt gerendert */}
              
          <Routes>
    {/* Index-Route = Dashboard */}
    <Route
      path="/"
      element={
        <Box>
          {/* ——— Häufig genutzte Funktionen ——— */}
<Box sx={{ mb: 4 }}>
  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
    Häufig genutzte Funktionen
  </Typography>
  <Grid container spacing={2}>
    <Grid item xs={12} sm={4}>
      <CardActionArea onClick={() => navigate('/mitglieder/neues')}>
        <Card sx={{ p:2, display:'flex', alignItems:'center', gap:2, borderRadius:2, boxShadow:1 }}>
          <PersonAddIcon color="primary" sx={{ fontSize:36 }} />
          <Typography variant="subtitle1" sx={{ fontWeight:600 }}>
            Neues Mitglied hinzufügen
          </Typography>
        </Card>
      </CardActionArea>
    </Grid>
    <Grid item xs={12} sm={4}>
      <CardActionArea onClick={() => navigate('/zahlungen/bussgelder')}>
        <Card sx={{ p:2, display:'flex', alignItems:'center', gap:2, borderRadius:2, boxShadow:1 }}>
          <GavelIcon color="primary" sx={{ fontSize:36 }} />
          <Typography variant="subtitle1" sx={{ fontWeight:600 }}>
            Bußgeld erfassen
          </Typography>
        </Card>
      </CardActionArea>
    </Grid>
    <Grid item xs={12} sm={4}>
      <CardActionArea onClick={() => navigate('/zahlungen/alle')}>
        <Card sx={{ p:2, display:'flex', alignItems:'center', gap:2, borderRadius:2, boxShadow:1 }}>
          <PaymentIcon color="primary" sx={{ fontSize:36 }} />
          <Typography variant="subtitle1" sx={{ fontWeight:600 }}>
            Zahlungseingänge verwalten
          </Typography>
        </Card>
      </CardActionArea>
    </Grid>
  </Grid>
</Box>
{/* —————————————— Ende Funktionen —————————————— */}

          <Box>
                {/* KPI Cards */}
                <Grid container spacing={{ xs: 2, md: 4 }} sx={{ mb: { xs: 3, md: 6 }, justifyContent: 'center' }}>
                  {kpiCards.map((card, idx) => (
                    <Grid item xs={6} sm={4} md={2.4} lg={2.2} key={card.label} sx={{ display: 'flex', justifyContent: 'center' }}>
                      <Card elevation={3} sx={{
                        p: { xs: 2, md: 3 },
                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                        minWidth: { xs: 140, md: 170 }, maxWidth: 220, minHeight: { xs: 110, md: 130 },
                        borderRadius: 7,
                        boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
                        gap: 1.2,
                        transition: 'box-shadow 0.2s',
                        bgcolor: 'background.paper',
                        '&:hover': { boxShadow: '0 6px 32px rgba(0,0,0,0.13)' },
                      }}>
                        <Tooltip title={card.label}>
                          <Box sx={{ mb: 0.5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{React.cloneElement(card.icon, { fontSize: 'large', sx: { mr: 0.5 } })}</Box>
                        </Tooltip>
                        <Typography variant="h3" sx={{ fontWeight: 900, mb: 0.2, textAlign: 'center', fontSize: { xs: 28, md: 34 }, color: 'text.primary' }}>{card.value}</Typography>
                        <Typography variant="subtitle2" color="text.secondary" sx={{ textAlign: 'center', fontSize: { xs: 13, md: 15 }, fontWeight: 600, letterSpacing: 0.2 }}>{card.label}</Typography>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
                {/* Charts & Letzte Zahlungseingänge */}
                <Grid container spacing={{ xs: 2, md: 4 }} alignItems="stretch" justifyContent="center" sx={{ mb: { xs: 2, md: 0 } }}>
                  {/* Charts-Block */}
                  <Grid item xs={12} lg={8.2}>
                    <Grid container spacing={{ xs: 2, md: 4 }}>
                      <Grid item xs={12} md={4}>
                        <Card elevation={3} sx={{ flex: 1, minWidth: 320, maxWidth: 650, minHeight: 480, display: 'flex', flexDirection: 'column', borderRadius: 7, boxShadow: '0 2px 16px rgba(0,0,0,0.08)', justifyContent: 'center', p: { xs: 2.5, md: 4 } }}>
                          <Typography variant="h5" sx={{ mb: 2, fontWeight: 800, fontSize: 24, letterSpacing: '-0.5px', textAlign: 'center' }}>Spenden & Bußgelder (Monat)</Typography>
                          <Box sx={{ width: '100%', flex: 1, minHeight: 350 }}>
                            <ResponsiveBar
                              data={barChartData}
                              keys={['Spenden', 'Bußgelder']}
                              indexBy="monat"
                              margin={{ top: 18, right: 35, bottom: 50, left: 60 }}
                              padding={0.1}
                              groupMode="grouped"
                              colors={({ id }) => id === 'Spenden' ? theme.palette.primary.main : theme.palette.secondary.main}
                              axisBottom={{ tickSize: 5, tickPadding: 0, tickRotation: 0, legend: '', legendPosition: 'middle', legendOffset: 30, tickFontSize: 17 }}
                              axisLeft={{ tickSize: 5, tickPadding: 0, tickRotation: 0, legend: 'Betrag (€)', legendPosition: 'middle', legendOffset: -54, tickFontSize: 17 }}
                              labelSkipWidth={24}
                              labelSkipHeight={18}
                              labelTextColor="#fff"
                              animate
                              legends={[
                                { dataFrom: 'keys', anchor: 'bottom', direction: 'row', justify: false, translateY: 50, itemsSpacing: 12, itemWidth: 90, itemHeight: 24, symbolSize: 18, itemTextColor: '#222', effects: [{ on: 'hover', style: { itemTextColor: '#000' } }] },
                              ]}
                              theme={{
                                axis: { legend: { text: { fontSize: 17, fontWeight: 800 } }, ticks: { text: { fontSize: 16, fontWeight: 700, fill: '#222' } } },
                                legends: { text: { fontSize: 16, fontWeight: 700 } },
                                labels: { text: { fontSize: 16, fontWeight: 700 } },
                              }}
                              tooltip={({ id, value, color }) => (
                                <Box sx={{ p: 1, color, fontWeight: 700 }}><b>{id}:</b> {value} €</Box>
                              )}
                            />
                          </Box>
                        </Card>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Card elevation={3} sx={{
                          flex: 1,
                          minWidth: { xs: 200, md: 320 },
                          maxWidth: { xs: 260, md: 340 },
                          minHeight: { xs: 260, md: 480 },
                          display: 'flex',
                          flexDirection: 'column',
                          borderRadius: 7,
                          boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
                          justifyContent: 'center',
                          alignItems: 'center',
                          p: { xs: 2, md: 4 },
                        }}>
                          <Typography variant="h5" sx={{ mb: 2, fontWeight: 800, fontSize: 24, letterSpacing: '-0.5px', textAlign: 'center' }}>Verteilung</Typography>
                          <Box sx={{ width: '100%', flex: 1, minHeight: 10 }}>
                            <ResponsivePie
                              data={pieChartData}
                              margin={{ top: 18, right: 18, bottom: 54, left: 18 }}
                              innerRadius={0.68}
                              padAngle={2}
                              cornerRadius={7}
                              colors={({ id }) => id === 'Spenden' ? theme.palette.primary.main : theme.palette.secondary.main}
                              borderWidth={2}
                              borderColor={{ from: 'color', modifiers: [['darker', 0.4]] }}
                              enableArcLinkLabels={false}
                              arcLabelsSkipAngle={10}
                              arcLabelsTextColor='#000'
                              animate
                              legends={[
                                {
                                  anchor: 'bottom',
                                  direction: 'row',
                                  justify: false,
                                  translateY: 54,
                                  itemsSpacing: 12,
                                  itemWidth: 90,
                                  itemHeight: 24,
                                  symbolSize: 18,
                                  itemTextColor: '#222',
                                  effects: [{ on: 'hover', style: { itemTextColor: '#000' } }],
                                },
                              ]}
                              theme={{
                                legends: { text: { fontSize: 16, fontWeight: 700 } },
                                labels: { text: { fontSize: 18, fontWeight: 800 } },
                              }}
                              tooltip={({ datum }) => (
                                <Box sx={{ p: 1, color: datum.color, fontWeight: 700, fontSize: 17 }}><b>{datum.label}:</b> {datum.value} €</Box>
                              )}
                              arcLabel={d => `${d.value}€`}
                            />
                          </Box>
                        </Card>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Card elevation={3} sx={{ flex: 1, minWidth: 320, maxWidth: 650, minHeight: 480, display: 'flex', flexDirection: 'column', borderRadius: 7, boxShadow: '0 2px 16px rgba(0,0,0,0.08)', justifyContent: 'center', p: { xs: 2.5, md: 4 } }}>
                          <Typography variant="h5" sx={{ mb: 2, fontWeight: 800, fontSize: 24, letterSpacing: '-0.5px', textAlign: 'center' }}>Verlauf (Spenden & Bußgelder)</Typography>
                          <Box sx={{ width: '100%', flex: 1, minHeight: 350 }}>
                            <ResponsiveLine
                              data={lineChartData}
                              margin={{ top: 18, right: 5, bottom: 54, left: 70 }}
                              xScale={{ type: 'point' }}
                              yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: false, reverse: false }}
                              axisBottom={{ tickSize: 5, tickPadding: 8, tickRotation: 0, legend: '', legendPosition: 'middle', legendOffset: 34, tickFontSize: 17 }}
                              axisLeft={{ tickSize: 5, tickPadding: 8, tickRotation: 0, legend: 'Betrag (€)', legendPosition: 'middle', legendOffset: -63, tickFontSize: 17 }}
                              colors={({ id }) => id === 'Spenden' ? theme.palette.primary.main : theme.palette.secondary.main}
                              pointSize={10}
                              pointColor={{ theme: 'background' }}
                              pointBorderWidth={2}
                              pointBorderColor={{ from: 'serieColor' }}
                              pointLabelYOffset={-12}
                              enableSlices="x"
                              useMesh
                              legends={[
                                { anchor: 'bottom', direction: 'row', justify: false, translateY: 54, itemsSpacing: 12, itemWidth: 90, itemHeight: 24, symbolSize: 18, itemTextColor: '#222', effects: [{ on: 'hover', style: { itemTextColor: '#000' } }] },
                              ]}
                              theme={{
                                axis: { legend: { text: { fontSize: 17, fontWeight: 800 } }, ticks: { text: { fontSize: 16, fontWeight: 700, fill: '#222' } } },
                                legends: { text: { fontSize: 16, fontWeight: 700 } },
                                labels: { text: { fontSize: 16, fontWeight: 700 } },
                              }}
                              tooltip={({ point }) => (
                                <Box sx={{ p: 1, color: point.serieColor, fontWeight: 700 }}><b>{point.serieId}:</b> {point.data.yFormatted} €</Box>
                              )}
                            />
                          </Box>
                        </Card>
                      </Grid>
                    </Grid>
                  </Grid>
                  {/* Tabelle Letzte Zahlungseingänge */}
                  <Grid item xs={12} lg={3.8}>
                    <Card elevation={3} sx={{ p: { xs: 2, md: 3 }, height: '100%', minHeight: { xs: 340, md: 340, lg: 340 }, borderRadius: 7, boxShadow: '0 2px 16px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'stretch' }}>
                      <Typography variant="h5" sx={{ mb: 2, fontWeight: 800, fontSize: 22, letterSpacing: '-0.5px', textAlign: 'center' }}>Letzte Zahlungseingänge</Typography>
                      <Box sx={{ height: 350, width: '100%', pt: 1 }}>
                        <DataGrid
                          rows={paymentRows}
                          columns={paymentColumns.map(col => ({ ...col, flex: 1, minWidth: 120, headerAlign: 'center', align: 'center' }))}
                          pageSize={8}
                          rowsPerPageOptions={[6, 10, 100]}
                          disableSelectionOnClick
                          sx={{
                            bgcolor: 'background.paper',
                            borderRadius: 2,
                            fontSize: 15,
                            '& .MuiDataGrid-columnHeaders': { fontWeight: 800, fontSize: 17 },
                            '& .MuiDataGrid-row': { minHeight: 38 },
                            '& .MuiDataGrid-cell': { py: 0.5 },
                            '& .MuiDataGrid-footerContainer': { mt: 1 },
                          }}
                        />
                      </Box>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
        </Box>
      }
    />
    {/* Mitglieder */}
    <Route path="/mitglieder" element={<MitgliederUebersicht />} />
    <Route path="/mitglieder/neues" element={<MitgliedDetailansicht />} />
    <Route path="/mitglieder/tags" element={<MitgliederTags />} />
    {/* Zahlungseingänge */}
    <Route path="/zahlungen/alle" element={<ZahlungseingaengeScreen />} />
    <Route path="/zahlungen/bussgelder" element={<BussgelderScreen />} />
    {/* Newsletter */}
    <Route path="/newsletter" element={<NewsletterScreen />} />
    {/* Admin */}
    <Route path="/admin/stammdaten" element={<AdminStammdatenScreen />} />
    <Route path="/admin/hilfe" element={<AdminHilfeScreen />} />
    {/* Fallback */}
    <Route path="*" element={<Typography>Seite nicht gefunden</Typography>} />
  </Routes>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App; 