import React from 'react';
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  LinearProgress,
} from '@mui/material';
import { motion } from 'framer-motion';
import { Palette, School, EmojiEvents, Favorite } from '@mui/icons-material';

const About = () => {
  const skills = [
    { name: 'Diseño de Modas', level: 95 },
    { name: 'Patronaje', level: 90 },
    { name: 'Ilustración de Moda', level: 85 },
    { name: 'Selección de Tejidos', level: 92 },
    { name: 'Tendencias', level: 88 },
    { name: 'Confección', level: 87 },
  ];

  const achievements = [
    {
      icon: EmojiEvents,
      title: 'Premio Joven Diseñadora 2023',
      description: 'Reconocimiento por innovación en diseño sostenible',
    },
    {
      icon: School,
      title: 'Graduada con Honores',
      description: 'Licenciatura en Diseño de Modas, Universidad de Arte',
    },
    {
      icon: Palette,
      title: '+100 Diseños Creados',
      description: 'Colección diversa de piezas únicas y personalizadas',
    },
    {
      icon: Favorite,
      title: 'Clientes Satisfechas',
      description: 'Más de 50 clientas felices con diseños exclusivos',
    },
  ];

  const values = [
    {
      title: 'Sostenibilidad',
      description: 'Compromiso con la moda responsable y materiales eco-friendly.',
    },
    {
      title: 'Exclusividad',
      description: 'Cada diseño es único y personalizado para cada cliente.',
    },
    {
      title: 'Calidad',
      description: 'Atención meticulosa al detalle en cada puntada.',
    },
    {
      title: 'Innovación',
      description: 'Siempre explorando nuevas técnicas y tendencias.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h2"
            textAlign="center"
            sx={{
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 700,
            }}
          >
            Acerca de Mí
          </Typography>
        </motion.div>

        {/* Main Bio Section */}
        <Grid container spacing={6} sx={{ mb: 8 }}>
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Box sx={{ textAlign: 'center' }}>
                <Avatar
                  sx={{
                    width: 250,
                    height: 250,
                    mx: 'auto',
                    mb: 3,
                    background: 'linear-gradient(45deg, #D4AF37, #2C2C2C)',
                    fontSize: '3rem',
                    color: 'white',
                  }}
                >
                  [Foto]
                </Avatar>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                  [Tu Nombre]
                </Typography>
                <Typography variant="h6" sx={{ color: 'secondary.main', mb: 2 }}>
                  Diseñadora de Modas
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 1 }}>
                  <Chip label="Creativa" variant="outlined" />
                  <Chip label="Innovadora" variant="outlined" />
                  <Chip label="Detallista" variant="outlined" />
                </Box>
              </Box>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={8}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                Mi Historia
              </Typography>
              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
                Desde pequeña, siempre me fascinó el mundo de la moda. Lo que comenzó como un hobby 
                dibujando vestidos en mis cuadernos, se convirtió en mi pasión y carrera profesional. 
                Cada diseño que creo lleva una parte de mi alma y mi visión única del arte wearable.
              </Typography>
              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
                Mi filosofía se basa en crear piezas que no solo se vean hermosas, sino que también 
                hagan sentir poderosa y confiada a quien las use. Creo firmemente que la moda es una 
                forma de expresión personal y cada mujer merece sentirse especial.
              </Typography>
              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
                Trabajo con materiales de la más alta calidad y me esfuerzo por mantener prácticas 
                sostenibles en mi proceso creativo. Cada cliente es única, y por eso cada diseño 
                es completamente personalizado para reflejar su personalidad y estilo.
              </Typography>
            </motion.div>
          </Grid>
        </Grid>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h3"
            textAlign="center"
            sx={{ mb: 6, fontSize: { xs: '2rem', md: '2.5rem' } }}
          >
            Mis Habilidades
          </Typography>
          <Grid container spacing={4} sx={{ mb: 8 }}>
            {skills.map((skill, index) => (
              <Grid item xs={12} sm={6} key={skill.name}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {skill.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {skill.level}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={skill.level}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: 'grey.200',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: 'secondary.main',
                          borderRadius: 4,
                        },
                      }}
                    />
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h3"
            textAlign="center"
            sx={{ mb: 6, fontSize: { xs: '2rem', md: '2.5rem' } }}
          >
            Logros y Reconocimientos
          </Typography>
          <Grid container spacing={4} sx={{ mb: 8 }}>
            {achievements.map((achievement, index) => (
              <Grid item xs={12} sm={6} md={3} key={achievement.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      textAlign: 'center',
                      p: 2,
                      border: 'none',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                      },
                    }}
                  >
                    <CardContent>
                      <Box
                        sx={{
                          width: 64,
                          height: 64,
                          backgroundColor: 'secondary.main',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          mb: 2,
                        }}
                      >
                        <achievement.icon sx={{ fontSize: 32, color: 'white' }} />
                      </Box>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        {achievement.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {achievement.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h3"
            textAlign="center"
            sx={{ mb: 6, fontSize: { xs: '2rem', md: '2.5rem' } }}
          >
            Mis Valores
          </Typography>
          <Grid container spacing={4}>
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} key={value.title}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      p: 3,
                      border: `2px solid transparent`,
                      background: 'linear-gradient(white, white) padding-box, linear-gradient(45deg, #D4AF37, #2C2C2C) border-box',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.02)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 0 }}>
                      <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: 'secondary.main' }}>
                        {value.title}
                      </Typography>
                      <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                        {value.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </motion.div>
  );
};

export default About;
