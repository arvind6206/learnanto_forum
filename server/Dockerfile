# ---------- Stage 1: Base Node Image ----------
FROM node:20-alpine

# ---------- Set Working Directory ----------
WORKDIR /app

# ---------- Copy Package Files ----------
COPY package*.json ./

# ---------- Install Dependencies ----------
RUN npm install

# ---------- Copy Application Files ----------
COPY . .

# ---------- Expose the App Port ----------
EXPOSE 8080

# ---------- Start the Application ----------
CMD ["npm", "start"]
