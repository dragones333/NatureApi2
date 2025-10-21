# ===== Etapa 1: Compilar el proyecto Angular =====
FROM node:20 AS build

# Crear carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de configuración e instalar dependencias
COPY package*.json ./
RUN npm install

# Copiar todo el proyecto al contenedor
COPY . .

# Compilar el proyecto Angular en modo producción
RUN npm run build --prod

# ===== Etapa 2: Servir la app con Nginx =====
FROM nginx:alpine

# Copiar los archivos compilados al servidor Nginx
COPY --from=build /app/dist/naturefront/browser /usr/share/nginx/html

# Exponer el puerto 80 para acceder desde el navegador
EXPOSE 80

# Comando que ejecuta Nginx
CMD ["nginx", "-g", "daemon off;"]
