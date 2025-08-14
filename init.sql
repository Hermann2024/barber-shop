-- Script d'initialisation de la base de données BarberShop Pro
-- Enrichi avec de nombreux produits professionnels

-- Création des tables (générées automatiquement par JPA)
-- Ce script ajoute des données de test

-- Insertion de produits de test - LISSEURS PROFESSIONNELS
INSERT INTO products (name, description, price, category, brand, model, stock_quantity, image_url, is_active, created_at, updated_at) VALUES
('Lisseur Professionnel GHD Platinum+', 'Lisseur professionnel avec technologie ionique, contrôle de température précis de 185°C à 230°C, plaques en céramique, idéal pour tous types de cheveux', 299.99, 'lisseurs', 'GHD', 'Platinum+', 15, 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400', true, NOW(), NOW()),
('Lisseur BaByliss Pro 2000', 'Lisseur professionnel avec plaques en céramique, technologie ionique avancée, contrôle de température 150-200°C', 159.99, 'lisseurs', 'BaByliss', 'Pro 2000', 20, 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400', true, NOW(), NOW()),
('Lisseur Remington Pro Ionic', 'Lisseur professionnel avec technologie ionique, plaques en céramique, contrôle de température 150-200°C', 129.99, 'lisseurs', 'Remington', 'Pro Ionic', 25, 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400', true, NOW(), NOW()),
('Lisseur Philips Pro Style', 'Lisseur professionnel avec plaques en céramique, technologie ionique, contrôle de température 150-200°C', 179.99, 'lisseurs', 'Philips', 'Pro Style', 18, 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400', true, NOW(), NOW()),
('Lisseur Braun Pro Ionic', 'Lisseur professionnel avec plaques en céramique, technologie ionique avancée, contrôle de température 150-200°C', 199.99, 'lisseurs', 'Braun', 'Pro Ionic', 22, 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400', true, NOW(), NOW()),

-- TONDEUSES PROFESSIONNELLES
('Tondeuse Wahl Professional 5-Star', 'Tondeuse professionnelle haute performance avec moteur magnétique, idéale pour les coupes précises, lames en acier inoxydable', 189.99, 'tondeuses', 'Wahl', '5-Star', 25, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Tondeuse Andis Professional Master', 'Tondeuse professionnelle avec moteur magnétique, lames en acier inoxydable, idéale pour les coupes de précision', 249.99, 'tondeuses', 'Andis', 'Professional Master', 20, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Tondeuse Oster Professional 76', 'Tondeuse professionnelle avec moteur magnétique, lames en acier inoxydable, très silencieuse et précise', 299.99, 'tondeuses', 'Oster', 'Professional 76', 15, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Tondeuse Moser Professional 1400', 'Tondeuse professionnelle avec moteur magnétique, lames en acier inoxydable, design ergonomique', 179.99, 'tondeuses', 'Moser', 'Professional 1400', 30, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Tondeuse JRL Professional 2020', 'Tondeuse professionnelle avec moteur magnétique, lames en acier inoxydable, très légère et maniable', 159.99, 'tondeuses', 'JRL', 'Professional 2020', 28, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),

-- SÈCHE-CHEVEUX PROFESSIONNELS
('Sèche-cheveux Dyson Supersonic', 'Sèche-cheveux professionnel avec technologie Air Multiplier, contrôle intelligent de la température, très silencieux', 399.99, 'accessoires', 'Dyson', 'Supersonic', 10, 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400', true, NOW(), NOW()),
('Sèche-cheveux BaByliss Pro 2000W', 'Sèche-cheveux professionnel 2000W, technologie ionique, 3 vitesses, 3 températures', 89.99, 'accessoires', 'BaByliss', 'Pro 2000W', 35, 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400', true, NOW(), NOW()),
('Sèche-cheveux Remington Pro Ionic', 'Sèche-cheveux professionnel avec technologie ionique, 2000W, 3 vitesses, 3 températures', 79.99, 'accessoires', 'Remington', 'Pro Ionic', 40, 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400', true, NOW(), NOW()),
('Sèche-cheveux Philips Pro Style', 'Sèche-cheveux professionnel avec technologie ionique, 2000W, design ergonomique', 99.99, 'accessoires', 'Philips', 'Pro Style', 32, 'https://images.unsplash.com/photo-1522338146-5c5a16ff235e?w=400', true, NOW(), NOW()),

-- CISEAUX PROFESSIONNELS
('Ciseaux de Coiffure Jaguar Classic', 'Ciseaux professionnels en acier inoxydable, lame affûtée pour des coupes parfaites, longueur 5.5 pouces', 89.99, 'accessoires', 'Jaguar', 'Classic 5.5"', 30, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Ciseaux de Coiffure Jaguar Pro', 'Ciseaux professionnels en acier inoxydable, lame affûtée, design ergonomique, longueur 6 pouces', 129.99, 'accessoires', 'Jaguar', 'Pro 6"', 25, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Ciseaux de Coiffure Matsui Professional', 'Ciseaux professionnels en acier inoxydable, lame affûtée, très légers, longueur 5.5 pouces', 149.99, 'accessoires', 'Matsui', 'Professional 5.5"', 20, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Ciseaux de Coiffure Hikari Professional', 'Ciseaux professionnels en acier inoxydable, lame affûtée, design japonais, longueur 6 pouces', 199.99, 'accessoires', 'Hikari', 'Professional 6"', 18, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),

-- PEIGNES ET BROSSES PROFESSIONNELS
('Peigne Professionnel Kent', 'Peigne professionnel en bois de buis, dents fines et régulières, idéal pour le démêlage', 24.99, 'accessoires', 'Kent', 'Professional Wooden', 50, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Brosse Professionnelle Denman', 'Brosse professionnelle avec poils naturels, idéale pour le brushing et le démêlage', 34.99, 'accessoires', 'Denman', 'Professional Natural', 45, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Peigne à Lisser Professionnel', 'Peigne à lisser professionnel en céramique, résistant à la chaleur, idéal pour le lissage', 19.99, 'accessoires', 'Generic', 'Ceramic Straightening', 60, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),

-- RASOIRS PROFESSIONNELS
('Rasoir Professionnel Andis', 'Rasoir professionnel avec lame en acier inoxydable, design ergonomique, très précis', 79.99, 'accessoires', 'Andis', 'Professional Razor', 35, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Rasoir Professionnel Wahl', 'Rasoir professionnel avec lame en acier inoxydable, design ergonomique, très précis', 69.99, 'accessoires', 'Wahl', 'Professional Razor', 40, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),

-- PRODUITS DE FINITION
('Laque Professionnelle L''Oréal', 'Laque professionnelle forte tenue, sans résidus, volume maximum, 500ml', 29.99, 'accessoires', 'L''Oréal', 'Professional Hairspray', 80, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Gel Professionnel Schwarzkopf', 'Gel professionnel forte tenue, brillance naturelle, 250ml', 19.99, 'accessoires', 'Schwarzkopf', 'Professional Gel', 90, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Cire Professionnelle American Crew', 'Cire professionnelle pour cheveux, tenue forte, effet mat naturel, 85g', 24.99, 'accessoires', 'American Crew', 'Professional Wax', 70, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),

-- ACCESSOIRES DE STYLING
('Fer à Boucler Professionnel', 'Fer à boucler professionnel avec technologie ionique, contrôle de température 150-200°C', 89.99, 'accessoires', 'Generic', 'Professional Curling Iron', 25, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Bigoudis Professionnels', 'Lot de 12 bigoudis professionnels en mousse, différentes tailles, résistants à la chaleur', 39.99, 'accessoires', 'Generic', 'Professional Rollers Set', 60, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW()),
('Pince à Lisser Professionnelle', 'Pince à lisser professionnelle en céramique, résistante à la chaleur, design ergonomique', 49.99, 'accessoires', 'Generic', 'Professional Straightening Pliers', 30, 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400', true, NOW(), NOW());

-- Insertion d'utilisateurs de test
INSERT INTO users (email, password, first_name, last_name, phone, role, is_active, created_at, updated_at) VALUES
('admin@barbershop.com', '$2a$10$rDmFN6ZqJdcQjK1h8K8K8O8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K', 'Admin', 'User', '0123456789', 'ADMIN', true, NOW(), NOW()),
('client@example.com', '$2a$10$rDmFN6ZqJdcQjK1h8K8K8O8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K', 'Jean', 'Dupont', '0987654321', 'CLIENT', true, NOW(), NOW()),
('coiffeur@example.com', '$2a$10$rDmFN6ZqJdcQjK1h8K8K8O8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K', 'Marie', 'Martin', '0123456789', 'COIFFEUR', true, NOW(), NOW());

-- Insertion d'adresses de test
INSERT INTO addresses (user_id, street, city, state, zip_code, country, apartment, is_default) VALUES
(2, '123 Rue de la Paix', 'Paris', 'Île-de-France', '75001', 'France', 'Apt 4B', true),
(3, '456 Avenue des Champs', 'Lyon', 'Auvergne-Rhône-Alpes', '69001', 'France', 'Studio 2A', true);

-- Insertion d'avis de test
INSERT INTO reviews (user_id, product_id, rating, comment, created_at, updated_at) VALUES
(2, 1, 5, 'Excellent lisseur, très efficace et rapide ! La technologie ionique fait vraiment la différence.', NOW(), NOW()),
(2, 2, 4, 'Bonne tondeuse, coupe précise et silencieuse. Parfait pour un usage professionnel.', NOW(), NOW()),
(2, 3, 5, 'Sèche-cheveux exceptionnel, très silencieux et efficace. Le prix est justifié par la qualité.', NOW(), NOW()),
(3, 1, 5, 'Utilisé quotidiennement en salon, très fiable et efficace. Recommandé pour les professionnels.', NOW(), NOW()),
(3, 6, 4, 'Tondeuse de qualité professionnelle, lames très précises. Parfait pour les coupes dégradées.', NOW(), NOW()),
(2, 11, 5, 'Ciseaux excellents, très tranchants et confortables à utiliser. Qualité professionnelle.', NOW(), NOW()),
(3, 15, 4, 'Peigne de qualité, très résistant et confortable. Idéal pour le démêlage quotidien.', NOW(), NOW());
