// Configuration des images de produits avec de vraies URLs
export const productImages = {
  // LISSEURS
  'lisseur-ghd-platinum-plus': {
    url: 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400&h=400&fit=crop',
    alt: 'Lisseur GHD Platinum+ Professionnel',
    fallback: '💇'
  },
  'lisseur-ghd-gold': {
    url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
    alt: 'Lisseur GHD Gold',
    fallback: '💇'
  },
  'lisseur-babyliss-pro': {
    url: 'https://images.unsplash.com/photo-1559591935-c6c92c6c2c8c?w=400&h=400&fit=crop',
    alt: 'Lisseur Babyliss Pro',
    fallback: '💇'
  },
  
  // TONDEUSES
  'tondeuse-wahl-pro': {
    url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
    alt: 'Tondeuse Wahl Pro',
    fallback: '✂️'
  },
  'tondeuse-andis-pro': {
    url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
    alt: 'Tondeuse Andis Pro',
    fallback: '✂️'
  },
  'tondeuse-oster-pro': {
    url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
    alt: 'Tondeuse Oster Pro',
    fallback: '✂️'
  },
  
  // SÈCHE-CHEVEUX
  'seche-dyson-supersonic': {
    url: 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400&h=400&fit=crop',
    alt: 'Sèche-cheveux Dyson Supersonic',
    fallback: '💨'
  },
  'seche-babyliss-pro': {
    url: 'https://images.unsplash.com/photo-1559591935-c6c92c6c2c8c?w=400&h=400&fit=crop',
    alt: 'Sèche-cheveux Babyliss Pro',
    fallback: '💨'
  },
  'seche-ghd-air': {
    url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
    alt: 'Sèche-cheveux GHD Air',
    fallback: '💨'
  },
  
  // ACCESSOIRES
  'brosse-mason-pearson': {
    url: 'https://images.unsplash.com/photo-1559591935-c6c92c6c2c8c?w=400&h=400&fit=crop',
    alt: 'Brosse Mason Pearson',
    fallback: '🪮'
  },
  'ciseaux-pro': {
    url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
    alt: 'Ciseaux Professionnels',
    fallback: '✂️'
  },
  'peigne-pro': {
    url: 'https://images.unsplash.com/photo-1559591935-c6c92c6c2c8c?w=400&h=400&fit=crop',
    alt: 'Peigne Professionnel',
    fallback: '🪮'
  },
  
  // ÉQUIPEMENTS
  'fauteuil-coiffeur': {
    url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
    alt: 'Fauteuil Coiffeur Professionnel',
    fallback: '🪑'
  },
  'lavabo-pro': {
    url: 'https://images.unsplash.com/photo-1559591935-c6c92c6c2c8c?w=400&h=400&fit=crop',
    alt: 'Lavabo Professionnel',
    fallback: '🚰'
  },
  'miroir-pro': {
    url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
    alt: 'Miroir Professionnel',
    fallback: '🪞'
  }
};

// Fonction pour obtenir l'image d'un produit
export const getProductImage = (product) => {
  const name = product.name.toLowerCase();
  const category = product.category?.toLowerCase();
  
  // Recherche par nom de produit
  if (name.includes('ghd') && name.includes('platinum')) {
    return productImages['lisseur-ghd-platinum-plus'];
  }
  if (name.includes('ghd') && name.includes('gold')) {
    return productImages['lisseur-ghd-gold'];
  }
  if (name.includes('babyliss') && name.includes('lisseur')) {
    return productImages['lisseur-babyliss-pro'];
  }
  if (name.includes('wahl') && name.includes('pro')) {
    return productImages['tondeuse-wahl-pro'];
  }
  if (name.includes('andis')) {
    return productImages['tondeuse-andis-pro'];
  }
  if (name.includes('oster')) {
    return productImages['tondeuse-oster-pro'];
  }
  if (name.includes('dyson') && name.includes('supersonic')) {
    return productImages['seche-dyson-supersonic'];
  }
  if (name.includes('babyliss') && name.includes('seche')) {
    return productImages['seche-babyliss-pro'];
  }
  if (name.includes('ghd') && name.includes('air')) {
    return productImages['seche-ghd-air'];
  }
  if (name.includes('mason') && name.includes('pearson')) {
    return productImages['brosse-mason-pearson'];
  }
  if (name.includes('ciseaux')) {
    return productImages['ciseaux-pro'];
  }
  if (name.includes('peigne')) {
    return productImages['peigne-pro'];
  }
  if (name.includes('fauteuil')) {
    return productImages['fauteuil-coiffeur'];
  }
  if (name.includes('lavabo')) {
    return productImages['lavabo-pro'];
  }
  if (name.includes('miroir')) {
    return productImages['miroir-pro'];
  }
  
  // Recherche par catégorie
  switch (category) {
    case 'lisseurs':
      return productImages['lisseur-ghd-platinum-plus'];
    case 'tondeuses':
      return productImages['tondeuse-wahl-pro'];
    case 'seche-cheveux':
      return productImages['seche-dyson-supersonic'];
    case 'accessoires':
      return productImages['brosse-mason-pearson'];
    case 'equipements':
      return productImages['fauteuil-coiffeur'];
    default:
      return productImages['lisseur-ghd-platinum-plus'];
  }
};

// Images par défaut par catégorie
export const getDefaultImageByCategory = (category) => {
  const categoryImages = {
    'lisseurs': {
      url: 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400&h=400&fit=crop',
      alt: 'Lisseur Professionnel',
      fallback: '💇'
    },
    'tondeuses': {
      url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
      alt: 'Tondeuse Professionnelle',
      fallback: '✂️'
    },
    'seche-cheveux': {
      url: 'https://images.unsplash.com/photo-1559591935-c6c92c6c2c8c?w=400&h=400&fit=crop',
      alt: 'Sèche-cheveux Professionnel',
      fallback: '💨'
    },
    'accessoires': {
      url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop',
      alt: 'Accessoire Professionnel',
      fallback: '🪮'
    },
    'equipements': {
      url: 'https://images.unsplash.com/photo-1559591935-c6c92c6c2c8c?w=400&h=400&fit=crop',
      alt: 'Équipement Professionnel',
      fallback: '🪑'
    }
  };
  
  return categoryImages[category] || categoryImages['accessoires'];
};
