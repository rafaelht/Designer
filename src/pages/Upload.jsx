import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Paper,
  TextField,
  Button,
  Grid,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
} from '@mui/material';
import { CloudUpload, Delete, Add } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { useNavigate } from 'react-router-dom';

const Upload = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    tags: [],
    newTag: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const categories = [
    { value: 'formal', label: 'Formal' },
    { value: 'casual', label: 'Casual' },
    { value: 'business', label: 'Negocios' },
    { value: 'bohemian', label: 'Bohemio' },
    { value: 'seasonal', label: 'Estacional' },
  ];

  const onDrop = (acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9),
    }));
    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    multiple: true,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddTag = () => {
    if (formData.newTag.trim() && !formData.tags.includes(formData.newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, prev.newTag.trim()],
        newTag: '',
      }));
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove),
    }));
  };

  const handleRemoveFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.category || uploadedFiles.length === 0) {
      return;
    }

    setLoading(true);

    try {
      // Simular subida de archivos
      await new Promise(resolve => setTimeout(resolve, 2000));

      // En una aplicación real, aquí subirías las imágenes a un servicio de almacenamiento
      // y guardarías la información en una base de datos
      const newDesign = {
        id: Date.now(),
        title: formData.title,
        description: formData.description,
        category: formData.category,
        tags: formData.tags,
        image: uploadedFiles[0].preview, // Primera imagen como principal
        images: uploadedFiles.map(file => file.preview),
        createdAt: new Date().toISOString(),
      };

      // Guardar en localStorage como ejemplo
      const existingDesigns = JSON.parse(localStorage.getItem('uploadedDesigns') || '[]');
      existingDesigns.push(newDesign);
      localStorage.setItem('uploadedDesigns', JSON.stringify(existingDesigns));

      setSuccess(true);
      
      // Resetear formulario
      setFormData({
        title: '',
        description: '',
        category: '',
        tags: [],
        newTag: '',
      });
      setUploadedFiles([]);

      setTimeout(() => {
        navigate('/portfolio');
      }, 2000);

    } catch (error) {
      console.error('Error uploading design:', error);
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
      <Container maxWidth="md" sx={{ py: 8 }}>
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
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
            }}
          >
            Subir Nuevo Diseño
          </Typography>
          <Typography
            variant="body1"
            textAlign="center"
            sx={{
              mb: 6,
              color: 'text.secondary',
              fontSize: '1.1rem',
            }}
          >
            Comparte tu último diseño con el mundo. Agrega detalles y etiquetas para que sea fácil de encontrar.
          </Typography>
        </motion.div>

        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Alert severity="success" sx={{ mb: 4 }}>
              ¡Diseño subido exitosamente! Serás redirigido al portafolio en unos segundos.
            </Alert>
          </motion.div>
        )}

        <Paper
          component="form"
          onSubmit={handleSubmit}
          sx={{
            p: 4,
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          }}
        >
          <Grid container spacing={4}>
            {/* Upload Area */}
            <Grid item xs={12}>
              <Box
                {...getRootProps()}
                sx={{
                  border: '2px dashed',
                  borderColor: isDragActive ? 'secondary.main' : 'grey.300',
                  borderRadius: '12px',
                  p: 6,
                  textAlign: 'center',
                  cursor: 'pointer',
                  backgroundColor: isDragActive ? 'rgba(212, 175, 55, 0.05)' : 'grey.50',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: 'secondary.main',
                    backgroundColor: 'rgba(212, 175, 55, 0.05)',
                  },
                }}
              >
                <input {...getInputProps()} />
                <CloudUpload sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  {isDragActive
                    ? 'Suelta las imágenes aquí...'
                    : 'Arrastra y suelta imágenes aquí, o haz clic para seleccionar'
                  }
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Acepta JPG, PNG, GIF, WEBP hasta 10MB
                </Typography>
              </Box>

              {/* Preview uploaded files */}
              {uploadedFiles.length > 0 && (
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Imágenes seleccionadas:
                  </Typography>
                  <Grid container spacing={2}>
                    {uploadedFiles.map((file) => (
                      <Grid item xs={6} sm={4} md={3} key={file.id}>
                        <Box sx={{ position: 'relative' }}>
                          <img
                            src={file.preview}
                            alt="Preview"
                            style={{
                              width: '100%',
                              height: '150px',
                              objectFit: 'cover',
                              borderRadius: '8px',
                            }}
                          />
                          <Button
                            onClick={() => handleRemoveFile(file.id)}
                            sx={{
                              position: 'absolute',
                              top: 4,
                              right: 4,
                              minWidth: 'auto',
                              p: 0.5,
                              backgroundColor: 'rgba(0,0,0,0.7)',
                              color: 'white',
                              '&:hover': {
                                backgroundColor: 'rgba(0,0,0,0.9)',
                              },
                            }}
                          >
                            <Delete fontSize="small" />
                          </Button>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}
            </Grid>

            {/* Form Fields */}
            <Grid item xs={12}>
              <TextField
                name="title"
                label="Título del diseño"
                value={formData.title}
                onChange={handleInputChange}
                fullWidth
                required
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                name="description"
                label="Descripción"
                value={formData.description}
                onChange={handleInputChange}
                fullWidth
                required
                multiline
                rows={4}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Categoría</InputLabel>
                <Select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  label="Categoría"
                >
                  {categories.map((category) => (
                    <MenuItem key={category.value} value={category.value}>
                      {category.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  name="newTag"
                  label="Agregar etiqueta"
                  value={formData.newTag}
                  onChange={handleInputChange}
                  fullWidth
                  variant="outlined"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                />
                <Button
                  onClick={handleAddTag}
                  variant="outlined"
                  sx={{ minWidth: 'auto', px: 2 }}
                >
                  <Add />
                </Button>
              </Box>
            </Grid>

            {/* Tags Display */}
            {formData.tags.length > 0 && (
              <Grid item xs={12}>
                <Typography variant="subtitle2" gutterBottom>
                  Etiquetas:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {formData.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      onDelete={() => handleRemoveTag(tag)}
                      color="secondary"
                    />
                  ))}
                </Box>
              </Grid>
            )}

            {/* Submit Button */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading || !formData.title || !formData.description || !formData.category || uploadedFiles.length === 0}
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
                  {loading ? (
                    <>
                      <CircularProgress size={20} sx={{ mr: 1, color: 'white' }} />
                      Subiendo...
                    </>
                  ) : (
                    'Publicar Diseño'
                  )}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </motion.div>
  );
};

export default Upload;
