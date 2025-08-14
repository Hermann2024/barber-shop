#!/bin/bash

echo "🛑 Arrêt de BarberShop Pro..."
echo "=============================="

# Arrêter le backend Spring Boot
echo "🔧 Arrêt du backend Spring Boot..."
pkill -f "spring-boot:run" 2>/dev/null
pkill -f "BarberShopApplication" 2>/dev/null

# Arrêter le frontend React
echo "🎨 Arrêt du frontend React..."
pkill -f "react-scripts start" 2>/dev/null
pkill -f "node.*start" 2>/dev/null

# Attendre un peu pour que les processus se terminent
sleep 3

# Vérifier qu'il ne reste plus de processus
BACKEND_RUNNING=$(pgrep -f "spring-boot:run" | wc -l)
FRONTEND_RUNNING=$(pgrep -f "react-scripts start" | wc -l)

if [ $BACKEND_RUNNING -eq 0 ] && [ $FRONTEND_RUNNING -eq 0 ]; then
    echo "✅ Tous les services ont été arrêtés avec succès"
else
    echo "⚠️  Certains services sont encore en cours d'exécution"
    echo "   Backend: $BACKEND_RUNNING processus"
    echo "   Frontend: $FRONTEND_RUNNING processus"
    
    # Forcer l'arrêt si nécessaire
    if [ $BACKEND_RUNNING -gt 0 ]; then
        echo "🔄 Arrêt forcé du backend..."
        pkill -9 -f "spring-boot:run" 2>/dev/null
    fi
    
    if [ $FRONTEND_RUNNING -gt 0 ]; then
        echo "🔄 Arrêt forcé du frontend..."
        pkill -9 -f "react-scripts start" 2>/dev/null
    fi
fi

echo ""
echo "🎯 Services arrêtés:"
echo "   - Backend Spring Boot"
echo "   - Frontend React"
echo "   - Logs conservés dans backend.log et frontend.log"
echo ""
echo "🚀 Pour redémarrer, utilisez: ./start.sh"
