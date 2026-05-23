import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Grid, Card, CardContent, CardMedia, TextField, Box, InputAdornment, CardActionArea, CssBaseline } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PhoneIcon from '@mui/icons-material/Phone';
import MailOutlineIcon from '@mui/icons-material/Mail';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import EngineImg from './assets/engine.jpg';
import BrakesImg from './assets/brakes.webp';
import SuspensionImg from './assets/shock.jpg';
import TurboImg from './assets/turbo.webp';
import BatteryImg from './assets/battery.avif';
import OilImg from './assets/oil.jpg';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1a1a1a', 
    },
    secondary: {
      main: '#e31e24', 
    },
    background: {
      default: '#f4f4f4',
    },
  },
  typography: {
    fontFamily: '"Oswald", "Roboto", "Helvetica", "Arial", sans-serif', 
    h2: { fontWeight: 700, textTransform: 'uppercase' },
    h4: { fontWeight: 600 },
  },
});

const categories = [
  {
    title: 'Двигател',
    image: EngineImg,
    count: '150 000+ части',
  },
  {
    title: 'Спирачна Система',
    image: BrakesImg,
    count: '80 000+ части',
  },
  {
    title: 'Окачване',
    image: SuspensionImg,
    count: '95 000+ части',
  },
  {
    title: 'Турбокомпресори',
    image: TurboImg,
    count: '12 000+ части',
  },
  {
    title: 'Акумулатори',
    image: BatteryImg,
    count: '5 000+ части',
  },
  {
    title: 'Масла и Консумативи',
    image: OilImg,
    count: '30 000+ части',
  },
];

const HomePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState(''); // Състояние за въведения текст

  // Функция за изпълнение на търсенето
  const triggerSearch = () => {
    if (searchQuery.trim() !== '') {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Слушател за клавиша Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      triggerSearch();
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      <Box sx={{ flexGrow: 1 }}>
        {/* --- Навигация --- */}
        <AppBar position="sticky" elevation={3} sx={{ backgroundColor: 'primary.main', borderBottom: '3px solid #e31e24' }}>
          
        </AppBar>

        {/* --- Hero Section (Банер) --- */}
        <Box sx={{ 
          backgroundColor: '#000', 
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=1920&auto=format&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
          textAlign: 'center'
        }}>
          <Container maxWidth="md">
            <Typography variant="h2" gutterBottom fontWeight="bold" sx={{ letterSpacing: '2px' }}>
              Търсиш части за твоя автомобил
            </Typography>
            <Typography variant="h5" paragraph sx={{ fontWeight: 300, color: 'rgba(255,255,255,0.8)' }}>
              Най-големият сайт за авточасти в България. Бърза доставка, топ цени.
            </Typography>
            
            {/* Модерна лента за търсене */}
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Търси..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown} // Активира търсене при натискане на Enter
              sx={{ 
                backgroundColor: 'white', 
                borderRadius: '30px', 
                mt: 4,
                boxShadow: '0px 10px 30px rgba(0,0,0,0.5)',
                '& .MuiOutlinedInput-root': {
                    '& fieldset': { border: 'none' },
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <Button 
                      variant="contained" 
                      color="secondary" 
                      onClick={triggerSearch} // Активира търсене при клик на бутона
                      sx={{ borderRadius: '30px', px: 4 }}
                    >
                      ТЪРСИ
                    </Button>
                  </InputAdornment>
                )
              }}
            />
          </Container>
        </Box>

        {/* --- Категории --- */}
        <Container sx={{ py: 10 }} maxWidth="lg">
          <Box sx={{ width: '100%', px: 4, py: 8 }}>
            <Typography variant="h4" align="center" gutterBottom fontWeight="bold" sx={{ textTransform: 'uppercase', mb: 6 }}>
              ПАЗАРУВАЙ ПО КАТЕГОРИИ
            </Typography>
            
            <Box sx={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(6, 1fr)', 
              gap: '20px', 
              width: '100%'
            }}>
              {categories.map((category, index) => (
                <Card key={index} sx={{ 
                  borderRadius: '8px', 
                  boxShadow: 3,
                  transition: '0.3s', 
                  '&:hover': { transform: 'translateY(-10px)', boxShadow: '0px 15px 30px rgba(0,0,0,0.2)' } 
                }}>
                  <CardActionArea onClick={() => navigate(`/catalog?category=${category.title}`)}>
                    <CardMedia
                      component="img"
                      height="160"
                      image={category.image}
                      alt={category.title}
                      sx={{ transition: '0.5s', '&:hover': { scale: '1.1' } }}
                    />
                    <CardContent sx={{ 
                      position: 'absolute', 
                      bottom: 0, 
                      left: 0, 
                      width: '100%', 
                      background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)', 
                      color: 'white', 
                      pt: 4,
                      px: 1.5 
                    }}>
                      <Typography gutterBottom variant="body1" sx={{ fontWeight: 'bold', fontSize: '0.95rem', lineHeight: '1.2' }}>
                        {category.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontStyle: 'italic' }}>
                        {category.count}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              ))}
            </Box>
          </Box>
        </Container>

        {/* --- Футър --- */}
        <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 8, mt: 8, borderTop: '1px solid rgba(255,255,255,0.1)' }} component="footer">
          <Container maxWidth="lg">
            <Grid container spacing={5}>
              <Grid item xs={12} sm={5}>
                <Typography variant="h5" gutterBottom sx={{fontWeight: 'bold'}}>AUTO PARTS PRO</Typography>
                <Typography variant="body2" sx={{color: 'rgba(255,255,255,0.6)', maxWidth: '400px'}}>Вашият доверен партньор за качествени авточасти и аксесоари. Вече над 10 години на пазара.</Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="h6" gutterBottom sx={{color: 'secondary.main'}}>Контакти</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}><PhoneIcon sx={{mr: 1, color: 'secondary.main'}} /><Typography variant="body2">0888 123 456</Typography></Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}><MailOutlineIcon sx={{mr: 1, color: 'secondary.main'}} /><Typography variant="body2">support@autoparts.bg</Typography></Box>
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="h6" gutterBottom sx={{color: 'secondary.main'}}>Бързи връзки</Typography>
                <Typography variant="body2" sx={{mb: 1, cursor: 'pointer', '&:hover': {color: 'secondary.main'}}}>Каталог</Typography>
                <Typography variant="body2" sx={{mb: 1, cursor: 'pointer', '&:hover': {color: 'secondary.main'}}}>Доставка</Typography>
                <Typography variant="body2" sx={{cursor: 'pointer', '&:hover': {color: 'secondary.main'}}}>Условия за ползване</Typography>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default HomePage;