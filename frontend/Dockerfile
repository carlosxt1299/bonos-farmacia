# Etapa 1: Build con Node.js
FROM node:22-slim AS build

WORKDIR /app

# ARG para la URL del API (se pasa durante el build)
ARG VITE_API_URL=http://localhost:8000

# Instalar pnpm
RUN npm install -g pnpm

# Copiar archivos de dependencias
COPY package.json pnpm-lock.yaml* ./

# Instalar dependencias
RUN pnpm install

# Copiar el resto del código y construir
COPY . .
RUN VITE_API_URL=${VITE_API_URL} pnpm run build

# Etapa 2: Servidor Nginx para producción
FROM nginx:stable-alpine

# Copiar configuración personalizada de nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar los archivos construidos desde la etapa anterior
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

