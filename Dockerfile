# Dockerfile para Intranet Corporativa
FROM nginx:alpine

# Información del mantenedor
LABEL maintainer="Intranet Team <intranet@empresa.com>"
LABEL description="Intranet Corporativa basada en cocha.com"
LABEL version="1.0"

# Copiar archivos de la aplicación al directorio de nginx
COPY index.html /usr/share/nginx/html/
COPY styles/ /usr/share/nginx/html/styles/
COPY scripts/ /usr/share/nginx/html/scripts/

# Copiar configuración personalizada de nginx (opcional)
COPY nginx.conf /etc/nginx/nginx.conf

# Exponer puerto 80
EXPOSE 80

# Comando por defecto
CMD ["nginx", "-g", "daemon off;"]