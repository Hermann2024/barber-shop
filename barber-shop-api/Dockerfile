FROM openjdk:17-jdk-slim

WORKDIR /app

# Copier le POM et télécharger les dépendances
COPY pom.xml .
COPY barber-shop-common/pom.xml barber-shop-common/
RUN mvn dependency:go-offline -B

# Copier le code source
COPY . .

# Compiler l'application
RUN mvn clean package -DskipTests

# Créer l'image finale
FROM openjdk:17-jre-slim

WORKDIR /app

# Copier le JAR compilé
COPY --from=0 /app/barber-shop-api/target/*.jar app.jar

# Exposer le port
EXPOSE 8080

# Commande de démarrage
CMD ["java", "-jar", "app.jar"]
