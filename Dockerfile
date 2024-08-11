# Especifique a imagem base
FROM node:18

# Defina o diretório de trabalho no container
WORKDIR /usr/src/app

# Copie os arquivos package.json e package-lock.json (ou yarn.lock)
COPY package*.json ./

# Instale as dependências do projeto
RUN npm install

# Copie os arquivos do projeto para o diretório de trabalho
COPY . .

# Gere os arquivos do Prisma
RUN npx prisma generate


# Exponha a porta que seu app usa
EXPOSE 3000

# Comando para rodar o aplicativo
CMD ["npm", "run", "dev"]
