# BarberShop Pro - Site de Vente de Machines pour Coiffeur

Site e-commerce spécialisé dans la vente de machines et accessoires professionnels pour coiffeur : lisseurs, tondeuses, et autres produits de dernière génération.

## 🚀 Technologies Utilisées

### Backend
- **Java 17** avec **Spring Boot 3.2.0**
- **Spring Data JPA** pour la persistance
- **PostgreSQL** comme base de données
- **Spring Security** pour l'authentification
- **JWT** pour les tokens d'authentification
- **Stripe** pour les paiements en ligne

### Frontend
- **React 18** avec hooks
- **React Router** pour la navigation
- **Styled Components** pour le styling
- **Axios** pour les appels API
- **React Icons** pour les icônes
- **React Toastify** pour les notifications

## 📁 Structure du Projet

```
barber-shop/
├── barber-shop-api/           # Module API principal
│   ├── src/main/java/
│   │   ├── com/barbershop/
│   │   │   ├── controller/    # Contrôleurs REST
│   │   │   ├── service/       # Services métier
│   │   │   └── BarberShopApplication.java
│   │   └── resources/
│   │       └── application.yml
├── barber-shop-common/        # Module commun
│   ├── src/main/java/
│   │   └── com/barbershop/common/
│   │       ├── entity/        # Entités JPA
│   │       └── repository/    # Repositories
├── barber-shop-frontend/      # Application React
│   ├── src/
│   │   ├── components/        # Composants réutilisables
│   │   ├── pages/            # Pages de l'application
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
├── pom.xml                    # POM principal Maven
└── README.md
```

## 🛠️ Installation et Configuration

### Prérequis
- **Java 17** ou supérieur
- **Maven 3.6** ou supérieur
- **Node.js 16** ou supérieur
- **PostgreSQL 12** ou supérieur

### 1. Configuration de la Base de Données

```sql
-- Créer la base de données
CREATE DATABASE barbershop;

-- Créer l'utilisateur (optionnel)
CREATE USER barbershop_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE barbershop TO barbershop_user;
```

### 2. Configuration des Variables d'Environnement

Créer un fichier `.env` dans le dossier `barber-shop-api` :

```bash
# Base de données
DB_URL=jdbc:postgresql://localhost:5432/barbershop
DB_USERNAME=postgres
DB_PASSWORD=your_password

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# JWT
JWT_SECRET=your_jwt_secret_key

# Email (optionnel)
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
```

### 3. Démarrage du Backend

```bash
# Aller dans le dossier du module API
cd barber-shop-api

# Compiler et démarrer l'application
mvn spring-boot:run
```

L'API sera accessible sur `http://localhost:8080`

### 4. Démarrage du Frontend

```bash
# Aller dans le dossier frontend
cd barber-shop-frontend

# Installer les dépendances
npm install

# Démarrer l'application
npm start
```

Le frontend sera accessible sur `http://localhost:3000`

## 🔧 Configuration de Stripe

1. Créer un compte sur [Stripe](https://stripe.com)
2. Récupérer les clés API dans le dashboard
3. Configurer les webhooks pour les notifications de paiement
4. Tester avec les cartes de test Stripe

## 📊 Fonctionnalités

### ✅ Implémentées
- [x] Catalogue de produits avec filtres
- [x] Système d'authentification JWT
- [x] Gestion des utilisateurs et profils
- [x] Système de panier
- [x] Paiements en ligne avec Stripe
- [x] Système de livraison
- [x] Avis et notations produits
- [x] Interface responsive

### 🔄 En Cours de Développement
- [ ] Gestion des commandes
- [ ] Système de notifications
- [ ] Tableau de bord administrateur
- [ ] Gestion des stocks
- [ ] Rapports de vente

## 🗄️ Modèle de Données

### Entités Principales
- **Product** : Produits (lisseurs, tondeuses, accessoires)
- **User** : Utilisateurs (clients, administrateurs)
- **Order** : Commandes
- **OrderItem** : Éléments de commande
- **Review** : Avis clients
- **Address** : Adresses de livraison

## 🔐 Sécurité

- Authentification JWT
- Validation des données
- Protection CSRF
- Gestion des rôles utilisateur
- Chiffrement des mots de passe

## 🚚 Livraison

- Calcul automatique des frais de port
- Suivi des commandes
- Notifications de statut
- Gestion des retours

## 💳 Paiements

- Intégration Stripe complète
- Paiements sécurisés
- Gestion des erreurs de paiement
- Remboursements automatiques

## 📱 Responsive Design

- Design mobile-first
- Interface adaptative
- Navigation tactile
- Optimisation des performances

## 🧪 Tests

```bash
# Tests backend
cd barber-shop-api
mvn test

# Tests frontend
cd barber-shop-frontend
npm test
```

## 📦 Déploiement

### Production
```bash
# Build du backend
cd barber-shop-api
mvn clean package

# Build du frontend
cd barber-shop-frontend
npm run build
```

### Docker (optionnel)
```bash
# Build des images
docker-compose build

# Démarrage des services
docker-compose up -d
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou problème :
- Créer une issue sur GitHub
- Contacter l'équipe de développement
- Consulter la documentation technique

## 🔄 Mise à Jour

```bash
# Mettre à jour le backend
cd barber-shop-api
mvn clean install

# Mettre à jour le frontend
cd barber-shop-frontend
npm update
```

---

**BarberShop Pro** - Votre partenaire pour l'équipement professionnel de coiffure ! ✂️💇‍♂️
