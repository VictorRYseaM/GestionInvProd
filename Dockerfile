# Versión de PocketBase (cambia si quieres otra más nueva)
ARG PB_VERSION=0.25.8

# Imagen base liviana
FROM alpine:latest

# Instalar herramientas necesarias
RUN apk add --no-cache \
    unzip \
    ca-certificates

ARG PB_VERSION

# Descargar PocketBase para Linux
ADD https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_amd64.zip /tmp/pb.zip

# Descomprimir y mover el binario
RUN unzip /tmp/pb.zip -d /pb/

# Exponer el puerto que usará PocketBase (8080 por defecto)
EXPOSE 8080

# Comando para iniciar
CMD ["/pb/pocketbase", "serve", "--http=0.0.0.0:8080"]
