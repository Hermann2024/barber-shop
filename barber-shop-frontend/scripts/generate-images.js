const fs = require('fs');
const path = require('path');

// Configuration des images par catégorie
const imageConfigs = {
  'lisseurs': {
    color: '#F399B9',
    icon: '💇',
    text: 'Lisseur',
    category: 'Professionnel'
  },
  'tondeuses': {
    color: '#3498A0',
    icon: '✂️',
    text: 'Tondeuse',
    category: 'Professionnel'
  },
  'seche-cheveux': {
    color: '#E74C3C',
    icon: '💨',
    text: 'Sèche-cheveux',
    category: 'Professionnel'
  },
  'accessoires': {
    color: '#9B59B6',
    icon: '🪮',
    text: 'Accessoire',
    category: 'Professionnel'
  },
  'equipements': {
    color: '#2ECC71',
    icon: '🪑',
    text: 'Équipement',
    category: 'Professionnel'
  }
};

// Fonction pour générer une image SVG
function generateSVG(product, config) {
  const name = product.name;
  const category = product.category;
  const brand = product.brand;
  
  return `<svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Background -->
  <rect width="400" height="400" fill="#F8F9FA"/>
  
  <!-- Product Icon -->
  <g transform="translate(150, 120)">
    <circle cx="50" cy="50" r="50" fill="${config.color}"/>
    <text x="50" y="60" font-family="Arial, sans-serif" font-size="40" fill="white" text-anchor="middle">${config.icon}</text>
  </g>
  
  <!-- Brand -->
  <text x="200" y="280" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#2C3E50" text-anchor="middle">${brand}</text>
  
  <!-- Product Name -->
  <text x="200" y="310" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#2C3E50" text-anchor="middle">${name}</text>
  
  <!-- Category -->
  <text x="200" y="335" font-family="Arial, sans-serif" font-size="14" fill="#7F8C8D" text-anchor="middle">${config.text} - ${config.category}</text>
  
  <!-- Price -->
  <text x="200" y="360" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#27AE60" text-anchor="middle">${product.price}€</text>
</svg>`;
}

// Fonction pour nettoyer le nom de fichier
function cleanFileName(str) {
  return str.toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

// Fonction pour générer toutes les images
function generateAllImages() {
  const productsDir = path.join(__dirname, '../public/images/products');
  
  // Créer le dossier s'il n'existe pas
  if (!fs.existsSync(productsDir)) {
    fs.mkdirSync(productsDir, { recursive: true });
  }
  
  // Produits d'exemple (vous pouvez les adapter selon votre base de données)
  const products = [
    { name: 'Lisseur GHD Platinum+', category: 'lisseurs', brand: 'GHD', price: 299.99 },
    { name: 'Tondeuse Wahl Pro', category: 'tondeuses', brand: 'Wahl', price: 189.99 },
    { name: 'Sèche Dyson Supersonic', category: 'seche-cheveux', brand: 'Dyson', price: 399.99 },
    { name: 'Brosse Pro', category: 'accessoires', brand: 'Mason Pearson', price: 89.99 },
    { name: 'Fauteuil Coiffeur', category: 'equipements', brand: 'Takara Belmont', price: 1299.99 }
  ];
  
  products.forEach(product => {
    const config = imageConfigs[product.category] || imageConfigs['accessoires'];
    const fileName = `${cleanFileName(product.category)}-${cleanFileName(product.name)}.svg`;
    const filePath = path.join(productsDir, fileName);
    
    const svgContent = generateSVG(product, config);
    fs.writeFileSync(filePath, svgContent);
    
    console.log(`✅ Image générée: ${fileName}`);
  });
  
  console.log('\n🎉 Toutes les images ont été générées !');
  console.log('📁 Dossier: ' + productsDir);
}

// Exécuter le script
if (require.main === module) {
  generateAllImages();
}

module.exports = { generateAllImages, generateSVG };
