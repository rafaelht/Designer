import React from 'react';
import {
  Box,
  Typography,
  Container,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
} from '@mui/material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Palette, Brush, Star } from '@mui/icons-material';

const Home = () => {
  const features = [
    {
      icon: Palette,
      title: 'Diseños Únicos',
      description: 'Cada pieza es creada con atención al detalle y un toque personal que refleja la individualidad.',
    },
    {
      icon: Brush,
      title: 'Creatividad Ilimitada',
      description: 'Exploramos nuevas tendencias y técnicas para crear diseños innovadores y vanguardistas.',
    },
    {
      icon: Star,
      title: 'Calidad Premium',
      description: 'Utilizamos los mejores materiales y técnicas de confección para garantizar la excelencia.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', md: '4rem' },
                    fontWeight: 700,
                    mb: 3,
                    background: 'linear-gradient(45deg, #2C2C2C, #D4AF37)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Fashion Studio
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: '1.2rem', md: '1.8rem' },
                    mb: 4,
                    color: 'text.secondary',
                    fontWeight: 300,
                  }}
                >
                  Donde la elegancia se encuentra con la creatividad
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: '1.1rem',
                    mb: 4,
                    color: 'text.secondary',
                    maxWidth: '500px',
                  }}
                >
                  Descubre una colección exclusiva de diseños que capturan la esencia de la moda moderna
                  con un toque artístico único. Cada pieza cuenta una historia de pasión y dedicación.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      component={Link}
                      to="/portfolio"
                      variant="contained"
                      size="large"
                      sx={{
                        backgroundColor: 'secondary.main',
                        color: 'white',
                        px: 4,
                        py: 2,
                        '&:hover': {
                          backgroundColor: 'secondary.dark',
                        },
                      }}
                    >
                      Ver Portafolio
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      component={Link}
                      to="/about"
                      variant="outlined"
                      size="large"
                      sx={{
                        borderColor: 'primary.main',
                        color: 'primary.main',
                        px: 4,
                        py: 2,
                        '&:hover': {
                          backgroundColor: 'primary.main',
                          color: 'white',
                        },
                      }}
                    >
                      Conoce Más
                    </Button>
                  </motion.div>
                </Box>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: { xs: '300px', md: '500px' },
                    borderRadius: '20px',
                    background: 'linear-gradient(45deg, #D4AF37, #2C2C2C)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '1.2rem',
                    textAlign: 'center',
                  }}
                >
                  [Imagen Principal del Portafolio]
                  <br />
                  <Typography variant="caption" sx={{ mt: 1, opacity: 0.8 }}>
                    Reemplaza esta área con tus mejores diseños
                  </Typography>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h2"
            textAlign="center"
            sx={{ mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}
          >
            ¿Por qué elegir nuestros diseños?
          </Typography>
          <Typography
            variant="body1"
            textAlign="center"
            sx={{ mb: 8, color: 'text.secondary', maxWidth: '600px', mx: 'auto' }}
          >
            Cada diseño es creado con pasión, dedicación y un enfoque único hacia la elegancia y la innovación.
          </Typography>
        </motion.div>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={feature.title}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    border: 'none',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      backgroundColor: 'secondary.main',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 3,
                    }}
                  >
                    <feature.icon sx={{ fontSize: 40, color: 'white' }} />
                  </Box>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    {feature.description}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          backgroundColor: 'primary.main',
          color: 'white',
          py: 10,
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h3"
              textAlign="center"
              sx={{ mb: 3, fontSize: { xs: '1.8rem', md: '2.5rem' } }}
            >
              ¿Lista para crear algo extraordinario?
            </Typography>
            <Typography
              variant="body1"
              textAlign="center"
              sx={{ mb: 4, opacity: 0.9, fontSize: '1.1rem' }}
            >
              Explora nuestro portafolio completo y descubre el mundo de posibilidades que tenemos para ti.
            </Typography>
            <Box sx={{ textAlign: 'center' }}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  component={Link}
                  to="/portfolio"
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: 'secondary.main',
                    color: 'white',
                    px: 6,
                    py: 2,
                    fontSize: '1.1rem',
                    '&:hover': {
                      backgroundColor: 'secondary.light',
                    },
                  }}
                >
                  Explorar Portafolio
                </Button>
              </motion.div>
            </Box>
          </motion.div>
        </Container>
      </Box>
    </motion.div>
  );
};

export default Home;
