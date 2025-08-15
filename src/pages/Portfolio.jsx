import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Dialog,
  DialogContent,
  IconButton,
  Fab,
  Tooltip,
} from '@mui/material';
import { Close, Add, FilterList } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');

  // Mock data - En una aplicación real, esto vendría de una API o base de datos
  const [designs, setDesigns] = useState([
    {
      id: 1,
      title: 'Vestido de Noche Elegante',
      category: 'formal',
      image: 'https://via.placeholder.com/400x600/D4AF37/FFFFFF?text=Vestido+Elegante',
      description: 'Un vestido de noche sofisticado con detalles en dorado y corte sirena.',
      tags: ['elegante', 'noche', 'dorado'],
    },
    {
      id: 2,
      title: 'Conjunto Casual Chic',
      category: 'casual',
      image: 'https://via.placeholder.com/400x500/2C2C2C/FFFFFF?text=Casual+Chic',
      description: 'Conjunto cómodo pero elegante para el día a día.',
      tags: ['casual', 'cómodo', 'versátil'],
    },
    {
      id: 3,
      title: 'Traje de Negocios',
      category: 'business',
      image: 'https://via.placeholder.com/400x550/666666/FFFFFF?text=Business+Suit',
      description: 'Traje profesional con líneas modernas y corte impecable.',
      tags: ['profesional', 'moderno', 'ejecutivo'],
    },
    {
      id: 4,
      title: 'Vestido Bohemio',
      category: 'bohemian',
      image: 'https://via.placeholder.com/400x580/8B4513/FFFFFF?text=Bohemian+Style',
      description: 'Diseño bohemio con estampados únicos y fluido movimiento.',
      tags: ['bohemio', 'libre', 'artístico'],
    },
    {
      id: 5,
      title: 'Colección Primavera',
      category: 'seasonal',
      image: 'https://via.placeholder.com/400x520/32CD32/FFFFFF?text=Spring+Collection',
      description: 'Colección fresca y colorida inspirada en la primavera.',
      tags: ['primavera', 'colorido', 'fresco'],
    },
    {
      id: 6,
      title: 'Vestido de Cóctel',
      category: 'formal',
      image: 'https://via.placeholder.com/400x560/800080/FFFFFF?text=Cocktail+Dress',
      description: 'Perfecto para eventos de cóctel y celebraciones especiales.',
      tags: ['cóctel', 'celebración', 'especial'],
    },
  ]);

  const categories = [
    { value: 'all', label: 'Todos' },
    { value: 'formal', label: 'Formal' },
    { value: 'casual', label: 'Casual' },
    { value: 'business', label: 'Negocios' },
    { value: 'bohemian', label: 'Bohemio' },
    { value: 'seasonal', label: 'Estacional' },
  ];

  const filteredDesigns = filter === 'all' 
    ? designs 
    : designs.filter(design => design.category === filter);

  const handleImageClick = (design) => {
    setSelectedImage(design);
  };

  const handleCloseDialog = () => {
    setSelectedImage(null);
  };

  // Simular carga de nuevos diseños desde localStorage o API
  useEffect(() => {
    const savedDesigns = localStorage.getItem('uploadedDesigns');
    if (savedDesigns) {
      const parsed = JSON.parse(savedDesigns);
      setDesigns(prevDesigns => [...prevDesigns, ...parsed]);
    }
  }, []);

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
            Mi Portafolio
          </Typography>
          <Typography
            variant="body1"
            textAlign="center"
            sx={{
              mb: 6,
              color: 'text.secondary',
              maxWidth: '600px',
              mx: 'auto',
              fontSize: '1.1rem',
            }}
          >
            Una colección cuidadosamente curada de mis diseños más recientes y populares.
            Cada pieza refleja mi pasión por la moda y la atención al detalle.
          </Typography>
        </motion.div>

        {/* Filter Buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6, flexWrap: 'wrap', gap: 1 }}>
          {categories.map((category) => (
            <motion.div
              key={category.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Chip
                label={category.label}
                onClick={() => setFilter(category.value)}
                variant={filter === category.value ? 'filled' : 'outlined'}
                sx={{
                  px: 2,
                  py: 1,
                  backgroundColor: filter === category.value ? 'secondary.main' : 'transparent',
                  color: filter === category.value ? 'white' : 'text.primary',
                  borderColor: 'secondary.main',
                  '&:hover': {
                    backgroundColor: filter === category.value ? 'secondary.dark' : 'rgba(212, 175, 55, 0.1)',
                  },
                }}
              />
            </motion.div>
          ))}
        </Box>

        {/* Portfolio Grid */}
        <Grid container spacing={4}>
          <AnimatePresence>
            {filteredDesigns.map((design, index) => (
              <Grid item xs={12} sm={6} md={4} key={design.id}>
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <Card
                    sx={{
                      cursor: 'pointer',
                      height: '100%',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 16px 48px rgba(0,0,0,0.2)',
                      },
                    }}
                    onClick={() => handleImageClick(design)}
                  >
                    <CardMedia
                      component="img"
                      sx={{
                        height: 300,
                        objectFit: 'cover',
                      }}
                      image={design.image}
                      alt={design.title}
                    />
                    <CardContent sx={{ p: 3 }}>
                      <Typography
                        variant="h6"
                        gutterBottom
                        sx={{ fontWeight: 600, mb: 1 }}
                      >
                        {design.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary', mb: 2 }}
                      >
                        {design.description}
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {design.tags.map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            sx={{
                              backgroundColor: 'rgba(212, 175, 55, 0.1)',
                              color: 'secondary.dark',
                              fontSize: '0.75rem',
                            }}
                          />
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </AnimatePresence>
        </Grid>

        {/* Empty State */}
        {filteredDesigns.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h5" sx={{ mb: 2, color: 'text.secondary' }}>
                No se encontraron diseños en esta categoría
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                Prueba con otra categoría o sube nuevos diseños
              </Typography>
            </Box>
          </motion.div>
        )}

        {/* Floating Action Button */}
        <Tooltip title="Subir nuevo diseño" placement="left">
          <Fab
            component={Link}
            to="/upload"
            color="secondary"
            sx={{
              position: 'fixed',
              bottom: 32,
              right: 32,
              zIndex: 1000,
            }}
          >
            <Add />
          </Fab>
        </Tooltip>
      </Container>

      {/* Image Dialog */}
      <Dialog
        open={Boolean(selectedImage)}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { borderRadius: '12px' }
        }}
      >
        <DialogContent sx={{ p: 0, position: 'relative' }}>
          {selectedImage && (
            <>
              <IconButton
                onClick={handleCloseDialog}
                sx={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  color: 'white',
                  zIndex: 1,
                  '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.7)',
                  },
                }}
              >
                <Close />
              </IconButton>
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                }}
              />
              <Box sx={{ p: 3 }}>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  {selectedImage.title}
                </Typography>
                <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>
                  {selectedImage.description}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {selectedImage.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      sx={{
                        backgroundColor: 'secondary.main',
                        color: 'white',
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default Portfolio;
