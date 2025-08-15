import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Grid,
  Paper,
  TextField,
  Button,
  Card,
  CardContent,
  Alert,
  CircularProgress,
  Chip,
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  AccessTime,
  Send,
  Instagram,
  Facebook,
  WhatsApp,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    projectType: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const contactInfo = [
    {
      icon: Email,
      title: 'Email',
      value: 'contact@fashionstudio.com',
      description: 'Respuesta en 24 horas',
    },
    {
      icon: Phone,
      title: 'Teléfono',
      value: '+1 (555) 123-4567',
      description: 'Lun - Vie, 9:00 AM - 6:00 PM',
    },
    {
      icon: LocationOn,
      title: 'Ubicación',
      value: 'Ciudad, País',
      description: 'Citas con previa coordinación',
    },
    {
      icon: AccessTime,
      title: 'Horarios',
      value: 'Lun - Vie: 9:00 - 18:00',
      description: 'Sáb: 10:00 - 14:00',
    },
  ];

  const socialLinks = [
    { icon: Instagram, name: 'Instagram', url: '#', color: '#E4405F' },
    { icon: Facebook, name: 'Facebook', url: '#', color: '#1877F2' },
    { icon: WhatsApp, name: 'WhatsApp', url: '#', color: '#25D366' },
  ];

  const projectTypes = [
    'Vestido de novia',
    'Vestido de fiesta',
    'Traje ejecutivo',
    'Diseño personalizado',
    'Consultoría de estilo',
    'Otro',
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simular envío de formulario
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // En una aplicación real, aquí enviarías los datos a tu backend
      console.log('Form submitted:', formData);
      
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        projectType: '',
      });

      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Header */}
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
            Contáctame
          </Typography>
          <Typography
            variant="body1"
            textAlign="center"
            sx={{
              mb: 8,
              color: 'text.secondary',
              fontSize: '1.1rem',
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            ¿Tienes una idea en mente? Me encantaría escuchar sobre tu proyecto y ayudarte a crear 
            el diseño perfecto que refleje tu personalidad única.
          </Typography>
        </motion.div>

        <Grid container spacing={6}>
          {/* Contact Information */}
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
                Información de Contacto
              </Typography>
              
              <Grid container spacing={3} sx={{ mb: 4 }}>
                {contactInfo.map((info, index) => (
                  <Grid item xs={12} key={info.title}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    >
                      <Card
                        sx={{
                          p: 2,
                          backgroundColor: 'background.paper',
                          border: '1px solid',
                          borderColor: 'grey.200',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderColor: 'secondary.main',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                          },
                        }}
                      >
                        <CardContent sx={{ p: 0 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Box
                              sx={{
                                width: 48,
                                height: 48,
                                backgroundColor: 'secondary.main',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <info.icon sx={{ color: 'white' }} />
                            </Box>
                            <Box>
                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                {info.title}
                              </Typography>
                              <Typography variant="body1" sx={{ color: 'text.primary' }}>
                                {info.value}
                              </Typography>
                              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                {info.description}
                              </Typography>
                            </Box>
                          </Box>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                  Sígueme en Redes Sociales
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  {socialLinks.map((social) => (
                    <motion.div
                      key={social.name}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Button
                        component="a"
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outlined"
                        startIcon={<social.icon />}
                        sx={{
                          borderColor: social.color,
                          color: social.color,
                          '&:hover': {
                            backgroundColor: social.color,
                            color: 'white',
                            borderColor: social.color,
                          },
                        }}
                      >
                        {social.name}
                      </Button>
                    </motion.div>
                  ))}
                </Box>
              </motion.div>
            </motion.div>
          </Grid>

          {/* Contact Form */}
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Paper
                component="form"
                onSubmit={handleSubmit}
                sx={{
                  p: 4,
                  borderRadius: '16px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                  border: '1px solid',
                  borderColor: 'grey.200',
                }}
              >
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                  Envíame un Mensaje
                </Typography>

                {success && (
                  <Alert severity="success" sx={{ mb: 3 }}>
                    ¡Mensaje enviado exitosamente! Te responderé pronto.
                  </Alert>
                )}

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="name"
                      label="Nombre completo"
                      value={formData.name}
                      onChange={handleInputChange}
                      fullWidth
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="email"
                      label="Email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      fullWidth
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="phone"
                      label="Teléfono"
                      value={formData.phone}
                      onChange={handleInputChange}
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="subject"
                      label="Asunto"
                      value={formData.subject}
                      onChange={handleInputChange}
                      fullWidth
                      required
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" gutterBottom>
                      Tipo de proyecto (opcional):
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                      {projectTypes.map((type) => (
                        <Chip
                          key={type}
                          label={type}
                          clickable
                          variant={formData.projectType === type ? 'filled' : 'outlined'}
                          color={formData.projectType === type ? 'secondary' : 'default'}
                          onClick={() => setFormData(prev => ({ 
                            ...prev, 
                            projectType: prev.projectType === type ? '' : type 
                          }))}
                        />
                      ))}
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      name="message"
                      label="Mensaje"
                      value={formData.message}
                      onChange={handleInputChange}
                      fullWidth
                      required
                      multiline
                      rows={6}
                      placeholder="Cuéntame sobre tu proyecto, ideas, inspiración, presupuesto estimado, fechas importantes..."
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={loading || !formData.name || !formData.email || !formData.subject || !formData.message}
                        startIcon={loading ? <CircularProgress size={20} /> : <Send />}
                        sx={{
                          backgroundColor: 'secondary.main',
                          color: 'white',
                          px: 6,
                          py: 2,
                          fontSize: '1.1rem',
                          '&:hover': {
                            backgroundColor: 'secondary.dark',
                          },
                        }}
                      >
                        {loading ? 'Enviando...' : 'Enviar Mensaje'}
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              mt: 8,
              p: 4,
              backgroundColor: 'grey.50',
              borderRadius: '16px',
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
              ¿Listo para comenzar tu proyecto?
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
              Cada diseño comienza con una conversación. Me encanta conocer tus ideas, 
              inspiraciones y visión para crear algo verdaderamente único para ti.
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Tiempo de respuesta promedio: 24 horas • Consulta inicial gratuita
            </Typography>
          </Box>
        </motion.div>
      </Container>
    </motion.div>
  );
};

export default Contact;
