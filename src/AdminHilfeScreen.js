import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Button,
  Stack,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const faqs = [
  {
    category: 'Mitgliederverwaltung',
    questions: [
      { q: 'Wie füge ich ein Mitglied hinzu?', a: 'Klicken Sie auf das Plus-Symbol in der Mitgliederübersicht.' },
      { q: 'Wie bearbeite ich Mitgliedsdaten?', a: 'Klicken Sie auf das Stift-Symbol in der Mitgliederliste.' },
    ],
  },
  {
    category: 'Zahlungseingänge',
    questions: [
      { q: 'Wie erfasse ich einen Zahlungseingang?', a: 'Nutzen Sie den Button „Zahlungseingang hinzufügen“.' },
    ],
  },
  {
    category: 'Newsletter',
    questions: [
      { q: 'Wie versende ich einen Newsletter?', a: 'Füllen Sie Betreff, Inhalt und Empfänger aus und klicken Sie auf „Newsletter senden“.' },
    ],
  },
];

const chat = [
  { from: 'user', text: 'Wie kann ich ein Mitglied löschen?' },
  { from: 'gpt', text: 'Gehen Sie in die Mitgliederübersicht und klicken Sie auf das Papierkorb-Symbol in der gewünschten Zeile.' },
  { from: 'user', text: 'Wie kann ich einen Newsletter an alle Mitglieder senden?' },
  { from: 'gpt', text: 'Wählen Sie im Newsletter-Screen alle Empfänger aus und klicken Sie auf „Newsletter senden“.' },
];

export default function AdminHilfeScreen() {
  return (
    <Card elevation={0} sx={{ borderRadius: 3, boxShadow: 2, maxWidth: 1100, mx: 'auto' }}>
      <CardContent>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Hilfe & FAQ</Typography>
        <Grid container spacing={4}>
          {/* FAQ-Panel */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>FAQ</Typography>
            {faqs.map((cat, i) => (
              <Box key={cat.category} sx={{ mb: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>{cat.category}</Typography>
                {cat.questions.map((q, j) => (
                  <Accordion key={j} sx={{ mb: 1 }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>{q.q}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography color="text.secondary">{q.a}</Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            ))}
          </Grid>
          {/* GPT-Chat-Panel */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Frauenhaus-GPT</Typography>
            <Box sx={{ bgcolor: '#f5f5f5', borderRadius: 2, p: 2, minHeight: 320, maxHeight: 340, overflowY: 'auto', mb: 2 }}>
              {chat.map((msg, i) => (
                <Box key={i} sx={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start', mb: 1 }}>
                  <Box sx={{
                    bgcolor: msg.from === 'user' ? 'primary.light' : 'secondary.light',
                    color: 'text.primary',
                    px: 2, py: 1, borderRadius: 2, maxWidth: '80%',
                    boxShadow: 1,
                  }}>
                    <Typography>{msg.text}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
            <Stack direction="row" spacing={2}>
              <TextField fullWidth size="small" label="Ihre Frage..." />
              <Button variant="contained" color="primary">Absenden</Button>
            </Stack>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
} 