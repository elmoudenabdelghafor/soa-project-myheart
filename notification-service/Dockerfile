FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY tsconfig.json ./

RUN npm install

COPY src/ ./src/

RUN npm run build

# Event consumers often don't expose ports unless for health checks, 
# but docker-compose assigns 3002 just in case
EXPOSE 3002

CMD ["npm", "start"]
