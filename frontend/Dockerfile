FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install


COPY . .

ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_APPINSIGHTS_CONNECTION_STRING

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]