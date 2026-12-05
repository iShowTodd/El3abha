FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npx prisma contract emit

EXPOSE 5000

CMD ["sh", "-c", "npx prisma db migrate && npm start"]
