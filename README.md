# CourseTool

O CourseTool ajuda a organizar plataformas de cursos, acompanhar o progresso dos estudos e manter o histórico de cursos e certificados em um só lugar.

## Como executar

Você precisa ter o [Node.js](https://nodejs.org/) instalado. Inicie o backend e o frontend em terminais separados.

### Backend

```bash
cd backend
npm install
```

Crie o arquivo `backend/.env` com estas configurações:

```env
PORT=3333
DB_PATH=./coursetool.db
```

Inicialize o banco de dados e inicie o servidor:

```bash
npm run db:init
npm run dev
```

O backend ficará disponível em `http://localhost:3333`.

### Frontend

Em outro terminal, a partir da pasta raiz do projeto:

```bash
cd frontend
npm install
```

Crie `frontend/.env` com o endereço do backend:

```env
VITE_API_URL=http://localhost:3333
```

Inicie a aplicação:

```bash
npm run dev
```

Abra no navegador o endereço mostrado pelo Vite no terminal (normalmente `http://localhost:5173`).

## Pontos de Melhoria

- Adicionar schemas zod para inputs de adicionar curso e plataforma
