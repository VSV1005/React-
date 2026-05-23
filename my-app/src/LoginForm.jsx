import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Container, Typography, Box, InputAdornment, IconButton } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

const LoginForm = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email('Невалиден имейл')
        .required('Задължително поле'),
      password: Yup.string()
        .required('Задължително поле'),
    }),
    onSubmit: (values) => {
      setServerError('');

      // Търсим потребителя ЕДИНСТВЕНО по неговия имейл
      axios.get(`http://localhost:3001/users?email=${values.email}`)
        .then(res => {
          if (res.data.length > 0) {
            const user = res.data[0];
            
            // Сравняваме паролите, превърнати в текст, за да избегнем проблеми с типа данни (число/текст)
            if (user.password.toString() === values.password.toString()) {
              // Успешен вход! Запазваме потребителя в сесията
              localStorage.setItem('user', JSON.stringify({ fullName: user.fullName, email: user.email }));
              
              alert(`Добре дошъл отново, ${user.fullName}!`);
              navigate('/'); // Пренасочване към Начална страница
              window.location.reload(); 
            } else {
              setServerError('Грешен имейл или парола!');
            }
          } else {
            setServerError('Грешен имейл или парола!');
          }
        })
        .catch(() => {
          setServerError('Няма връзка с базата данни. Проверете терминала!');
        });
    },
  });

  return (
    <Container maxWidth="xs">
      <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: '#1e1e1e', p: 4, borderRadius: 2 }}>
        <Typography variant="h5" sx={{ color: '#ffffff', fontWeight: 'bold', mb: 2 }}>
          Вход в системата
        </Typography>
        
        {serverError && (
          <Typography color="error" variant="body2" sx={{ mb: 2, fontWeight: 'bold' }}>
            {serverError}
          </Typography>
        )}

        <Box component="form" onSubmit={formik.handleSubmit} sx={{ mt: 1, width: '100%' }} autoComplete="off">
          <TextField
            fullWidth
            margin="normal"
            label="Имейл адрес"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
            inputProps={{ autoComplete: 'new-email' }}
            sx={{
              backgroundColor: '#fff',
              borderRadius: 1,
              '& .MuiInputBase-input': { color: '#000' },
              '& .MuiInputLabel-root': { color: '#666' },
              '& .MuiFormHelperText-root': { color: '#ff4444', fontWeight: 'bold' }
            }}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Парола"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" tabIndex={-1}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }
            }}
            inputProps={{ autoComplete: 'new-password' }}
            sx={{
              backgroundColor: '#fff',
              borderRadius: 1,
              '& .MuiInputBase-input': { color: '#000', paddingRight: '40px' },
              '& .MuiInputLabel-root': { color: '#666' },
              '& .MuiFormHelperText-root': { color: '#ff4444', fontWeight: 'bold' }
            }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 4, mb: 2, py: 1.2, backgroundColor: '#e31e24', fontWeight: 'bold', '&:hover': { backgroundColor: '#b31519' } }}
          >
            Влез
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default LoginForm;