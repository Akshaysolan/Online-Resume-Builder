const express = require('express');
const router = express.Router();

// Get available templates
router.get('/', (req, res) => {
  const templates = [
    {
      id: 'classic',
      name: 'Classic',
      description: 'Professional and traditional resume format',
      category: 'Professional',
      preview: '/images/templates/classic-preview.jpg',
      colorScheme: {
        primary: '#2563eb',
        secondary: '#1e293b',
        accent: '#64748b'
      }
    },
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean and contemporary design',
      category: 'Creative',
      preview: '/images/templates/modern-preview.jpg',
      colorScheme: {
        primary: '#7c3aed',
        secondary: '#1e293b',
        accent: '#94a3b8'
      }
    },
    {
      id: 'minimal',
      name: 'Minimal',
      description: 'Simple and elegant layout',
      category: 'Minimalist',
      preview: '/images/templates/minimal-preview.jpg',
      colorScheme: {
        primary: '#059669',
        secondary: '#1e293b',
        accent: '#6b7280'
      }
    }
  ];

  res.json(templates);
});

// Get template by ID
router.get('/:id', (req, res) => {
  const templateId = req.params.id;
  const templates = {
    classic: {
      id: 'classic',
      name: 'Classic',
      description: 'Professional and traditional resume format',
      structure: {
        sections: ['personal', 'summary', 'experience', 'education', 'skills', 'projects'],
        layout: 'single-column',
        style: 'traditional'
      }
    },
    modern: {
      id: 'modern',
      name: 'Modern',
      description: 'Clean and contemporary design',
      structure: {
        sections: ['personal', 'summary', 'skills', 'experience', 'education', 'projects'],
        layout: 'two-column',
        style: 'modern'
      }
    },
    minimal: {
      id: 'minimal',
      name: 'Minimal',
      description: 'Simple and elegant layout',
      structure: {
        sections: ['personal', 'experience', 'education', 'skills'],
        layout: 'single-column',
        style: 'minimal'
      }
    }
  };

  const template = templates[templateId];
  if (!template) {
    return res.status(404).json({ message: 'Template not found' });
  }

  res.json(template);
});

module.exports = router;