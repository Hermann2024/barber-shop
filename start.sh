#!/bin/bash

echo "🚀 Démarrage de BarberShop Pro..."
echo "=================================="

# Vérifier que Java est installé
if ! command -v java &> /dev/null; then
    echo "❌ Java n'est pas installé. Veuillez installer Java 17 ou supérieur."
    exit 1
fi

# Vérifier que Maven est installé
if ! command -v mvn &> /dev/null; then
    echo "❌ Maven n'est pas installé. Veuillez installer Maven 3.6 ou supérieur."
    exit 1
fi

# Vérifier que Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js 16 ou supérieur."
    exit 1
fi

# Vérifier que PostgreSQL est en cours d'exécution
if ! pg_isready -h localhost -p 5432 &> /dev/null; then
    echo "⚠️  PostgreSQL n'est pas accessible. Assurez-vous qu'il soit démarré."
    echo "   Vous pouvez le démarrer avec: brew services start postgresql (macOS)"
    echo "   ou: sudo systemctl start postgresql (Linux)"
fi

echo "✅ Prérequis vérifiés"
echo ""

# Démarrer le backend Spring Boot
echo "🔧 Démarrage du backend Spring Boot..."
cd barber-shop-api

# Vérifier si le fichier .env existe
if [ ! -f .env ]; then
    echo "⚠️  Fichier .env non trouvé. Création d'un fichier de configuration par défaut..."
    cat > .env << EOF
# Configuration de la base de données
DB_URL=jdbc:postgresql://localhost:5432/barbershop
DB_USERNAME=postgres
DB_PASSWORD=password

# Configuration Stripe (à remplacer par vos vraies clés)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Configuration JWT
JWT_SECRET=barbershopSecretKey2024

# Configuration Email (optionnel)
MAIL_USERNAME=
MAIL_PASSWORD=
EOF
    echo "✅ Fichier .env créé avec la configuration par défaut"
    echo "⚠️  N'oubliez pas de configurer vos vraies clés Stripe !"
fi

# Démarrer le backend en arrière-plan
echo "🚀 Lancement du backend..."
mvn spring-boot:run > ../backend.log 2>&1 &
BACKEND_PID=$!

# Attendre que le backend soit prêt
echo "⏳ Attente du démarrage du backend..."
sleep 30

# Vérifier que le backend fonctionne
if curl -s http://localhost:8080/api/products > /dev/null; then
    echo "✅ Backend démarré avec succès sur http://localhost:8080"
else
    echo "❌ Erreur lors du démarrage du backend. Vérifiez les logs dans backend.log"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

echo ""

# Démarrer le frontend React
echo "🎨 Démarrage du frontend React..."
cd ../barber-shop-frontend

# Installer les dépendances si nécessaire
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances npm..."
    npm install
fi

# Démarrer le frontend en arrière-plan
echo "🚀 Lancement du frontend..."
npm start > ../frontend.log 2>&1 &
FRONTEND_PID=$!

# Attendre que le frontend soit prêt
echo "⏳ Attente du démarrage du frontend..."
sleep 20

# Vérifier que le frontend fonctionne
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Frontend démarré avec succès sur http://localhost:3000"
else
    echo "❌ Erreur lors du démarrage du frontend. Vérifiez les logs dans frontend.log"
    kill $FRONTEND_PID 2>/dev/null
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

echo ""
echo "🎉 BarberShop Pro est maintenant opérationnel !"
echo "==============================================="
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8080"
echo "📊 Base de données: PostgreSQL sur localhost:5432"
echo ""
echo "📝 Logs:"
echo "   - Backend: backend.log"
echo "   - Frontend: frontend.log"
echo ""
echo "🛑 Pour arrêter les services, utilisez: ./stop.sh"
echo ""

# Fonction de nettoyage en cas d'interruption
cleanup() {
    echo ""
    echo "🛑 Arrêt des services..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ Services arrêtés"
    exit 0
}

# Capturer les signaux d'interruption
trap cleanup SIGINT SIGTERM

# Attendre indéfiniment
wait
