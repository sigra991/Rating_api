FROM node:24-slim

RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

WORKDIR /rating_api

COPY package*.json ./
RUN npm ci
COPY prisma ./prisma
COPY prisma.config.* ./

RUN npx prisma generate

COPY . .
EXPOSE 5000

# Jalankan migrasi database lalu nyalakan server
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
