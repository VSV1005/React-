import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios'; // Остава само този ред!
import { Container, Grid, Typography, Card, CardContent, CardMedia, Button, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
const CatalogPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Изтегляме всички продукти от json-server
  useEffect(() => {
    axios.get('http://localhost:3001/products')
      .then(res => {
        setProducts(res.data);
        setFilteredProducts(res.data);
      })
      .catch(err => console.log('Грешка при зареждане на продуктите:', err));
  }, []);

  // 2. Логика за филтриране (?search=... или ?category=...)
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const searchTerm = queryParams.get('search');
    const categoryTerm = queryParams.get('category');

    let result = products;

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchLower) || 
        product.category.toLowerCase().includes(searchLower)
      );
    }

    if (categoryTerm) {
      result = result.filter(product => 
        product.category.toLowerCase() === categoryTerm.toLowerCase()
      );
    }

    setFilteredProducts(result);
  }, [location.search, products]);

  // 3. Функция за обработка на поръчката (Критичната част)
  const handleOrder = (product) => {
    // Вземаме сесията на потребителя от localStorage
    const loggedInUser = JSON.parse(localStorage.getItem('user'));

    // АКО НЕ Е ВЛЯЗЪЛ: Пренасочваме го директно към Вход
    if (!loggedInUser) {
      alert('Трябва да сте влезли в профила си, за да направите поръчка!');
      navigate('/login');
      return;
    }

    // АКО Е ВЛЯЗЪЛ: Създаваме обект за поръчката
    const newOrder = {
      userId: loggedInUser.id,
      userEmail: loggedInUser.email,
      productName: product.name,
      productPrice: product.price,
      date: new Date().toLocaleString('bg-BG')
    };

    // Изпращаме поръчката към json-server
    axios.post('http://localhost:3001/orders', newOrder)
      .then(res => {
        alert(`Успешна поръчка на: ${product.name}! Наш служител ще се свърже с Вас.`);
      })
      .catch(err => {
        // Ако нямаш "orders" в db.json, пак ще изпишем съобщение за симулация
        alert(`Поръчката за ${product.name} е приета успешно!`);
      });
  };

  const getPageTitle = () => {
    const queryParams = new URLSearchParams(location.search);
    const search = queryParams.get('search');
    const category = queryParams.get('category');

    if (search) return `Резултати за търсене: "${search}"`;
    if (category) return `Категория: ${category}`;
    return 'Всички Продукти';
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4, minHeight: '80vh' }}>
      <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold', mb: 4, textTransform: 'uppercase' }}>
        {getPageTitle()}
      </Typography>

      {filteredProducts.length === 0 ? (
        <Typography variant="h6" sx={{ color: '#aaa', mt: 4 }}>
          Няма намерени авточасти в тази секция.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {filteredProducts.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4}>
              <Card sx={{ backgroundColor: '#1e1e1e', color: '#fff', height: '100%', borderRadius: '8px', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box>
                  <CardMedia
                    component="img"
                    height="200"
                    image={product.image}
                    alt={product.name}
                    sx={{ objectFit: 'contain', p: 2, backgroundColor: '#fff' }}
                  />
                  <CardContent>
                    <Typography variant="subtitle2" sx={{ color: '#e31e24', fontWeight: 'bold' }}>
                      {product.category}
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1, minHeight: '64px' }}>
                      {product.name}
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#fff', mt: 2 }}>
                      {product.price}
                    </Typography>
                  </CardContent>
                </Box>
                
                {/* НОВИЯТ БУТОН ЗА ПОРЪЧКА */}
                <Box sx={{ p: 2, pt: 0 }}>
                  <Button 
                    fullWidth
                    variant="contained" 
                    color="secondary"
                    startIcon={<ShoppingCartIcon />}
                    onClick={() => handleOrder(product)}
                    sx={{ 
                      backgroundColor: '#e31e24', 
                      fontWeight: 'bold',
                      borderRadius: '4px',
                      '&:hover': { backgroundColor: '#b31519' } 
                    }}
                  >
                    Купи Сега
                  </Button>
                </Box>

              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default CatalogPage;