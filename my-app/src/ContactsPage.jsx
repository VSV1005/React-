import React from 'react';
import { Container, Typography, Grid, Box, TextField, Button, Paper } from '@mui/material';

// --- НАПЪЛНО СИГУРЕН ИМПОРТ НА ИКОНИТЕ ---
import PhoneIcon from '@mui/icons-material/LocalPhone';
import RoomIcon from '@mui/icons-material/Room';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const ContactsPage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ textTransform: 'uppercase', borderBottom: '3px solid #e31e24', pb: 1, mb: 6 }}>
        Свържи се с нас
      </Typography>

      <Grid container spacing={5}>
        {/* Форма за контакт */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: '8px' }}>
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>Изпрати запитване</Typography>
            <Box component="form" noValidate sx={{ mt: 1 }}>
              <TextField margin="normal" fullWidth label="Име" required />
              <TextField margin="normal" fullWidth label="Имейл" type="email" required />
              <TextField margin="normal" fullWidth label="Тема" />
              <TextField margin="normal" fullWidth label="Съобщение" multiline rows={4} required />
              <Button type="submit" fullWidth variant="contained" color="secondary" sx={{ mt: 3, borderRadius: 0, py: 1.5, fontWeight: 'bold' }}>
                ИЗПРАТИ
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Информация и Работно време */}
        <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <RoomIcon sx={{ fontSize: 40, color: '#e31e24', mr: 2 }} />
            <Box>
              <Typography variant="h6" fontWeight="bold">Нашият магазин</Typography>
              <Typography variant="body1" color="text.secondary">гр. София, бул. Авточасти №100</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <PhoneIcon sx={{ fontSize: 40, color: '#e31e24', mr: 2 }} />
            <Box>
              <Typography variant="h6" fontWeight="bold">Телефон за връзка</Typography>
              <Typography variant="body1" color="text.secondary">0888 123 456 / 02 999 888</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <AccessTimeIcon sx={{ fontSize: 40, color: '#e31e24', mr: 2 }} />
            <Box>
              <Typography variant="h6" fontWeight="bold">Работно време</Typography>
              <Typography variant="body1" color="text.secondary">Понеделник - Петък: 09:00 - 18:00</Typography>
              <Typography variant="body1" color="text.secondary">Събота: 09:00 - 14:00 (Неделя: Почивен ден)</Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ContactsPage;