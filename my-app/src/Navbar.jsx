import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  
  // Вземаме записания потребител от localStorage (ако има такъв)
  const loggedInUser = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user'); // Изтриваме данните за сесията
    alert('Успешно излязохте от профила си!');
    navigate('/login'); // Пращаме го на Вход
    window.location.reload(); // Презареждаме за актуален статус на менюто
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: '#1e1e1e', boxShadow: 'none' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        
        {/* Лого / Название на сайта */}
        <Typography 
          variant="h6" 
          component={Link} 
          to="/" 
          sx={{ textDecoration: 'none', color: '#fff', fontWeight: 'bold', '&:hover': { color: '#e31e24' } }}
        >
          CarParts BG
        </Typography>

        {/* Навигационни линкове в средата/дясно */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button component={Link} to="/" sx={{ color: '#fff' }}>Начало</Button>
          <Button component={Link} to="/catalog" sx={{ color: '#fff' }}>Каталог</Button>
          <Button component={Link} to="/contacts" sx={{ color: '#fff' }}>Контакти</Button>

          {/* ДИНАМИЧНА ЛОГИКА: Проверка за влязъл потребител */}
          {loggedInUser ? (
            <>
              {/* Показваме името на влезлия потребител */}
              <Typography variant="body1" sx={{ color: '#fff', fontWeight: 'bold', ml: 2, borderBottom: '2px solid #e31e24', pb: 0.5 }}>
                Здравей, {loggedInUser.fullName}
              </Typography>
              
              {/* Бутон за изход */}
              <Button 
                onClick={handleLogout} 
                variant="outlined" 
                sx={{ color: '#fff', borderColor: '#e31e24', '&:hover': { backgroundColor: '#e31e24', borderColor: '#e31e24' } }}
              >
                Изход
              </Button>
            </>
          ) : (
            <>
              {/* Ако няма влязъл потребител - показваме стандартните бутони */}
              <Button 
                component={Link} 
                to="/login" 
                sx={{ color: '#fff' }}
              >
                Вход
              </Button>
              <Button 
                component={Link} 
                to="/register" 
                variant="contained" 
                sx={{ backgroundColor: '#e31e24', '&:hover': { backgroundColor: '#b31519' } }}
              >
                Регистрация
              </Button>
            </>
          )}
        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;