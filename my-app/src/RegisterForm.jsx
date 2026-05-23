import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Container, Typography, Box, InputAdornment, IconButton } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

const RegisterForm = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: Yup.object({
      fullName: Yup.string()
        .min(2, 'Твърде кратко име')
        .required('Задължително поле'),
      email: Yup.string()
        .email('Невалиден имейл')
        .required('Задължително поле'),
      password: Yup.string()
        .min(6, 'Паролата трябва да е поне 6 символа')
        .required('Задължително поле'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Паролите не съвпадат')
        .required('Задължително поле'),
    }),
    onSubmit: (values) => {
      setServerError('');
      axios.get(`http://localhost:3001/users?email=${values.email}`)
        .then(res => {
          if (res.data.length > 0) {
            setServerError('Този имейл адрес вече е регистриран!');
          } else {
            const { confirmPassword, ...userData } = values; 
            axios.post('http://localhost:3001/users', userData)
              .then(() => {
                alert('Регистрацията е успешна!');
                navigate('/login');
              })
              .catch(() => setServerError('Грешка при запис в базата данни.'));
          }
        })
        .catch(() => setServerError('Няма връзка с базата данни. Проверете терминала!'));
    },
  });

  return (
    <Container maxWidth="xs">
      <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: '#1e1e1e', p: 4, borderRadius: 2 }}>
        <Typography variant="h5" sx={{ color: '#ffffff', fontWeight: 'bold', mb: 2 }}>
          Регистрация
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
            label="Пълно име"
            name="fullName"
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.fullName && Boolean(formik.errors.fullName)}
            helperText={formik.touched.fullName && formik.errors.fullName}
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
          <TextField
            fullWidth
            margin="normal"
            label="Потвърди паролата"
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
            helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end" tabIndex={-1}>
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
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
            Регистрирай се
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default RegisterForm;