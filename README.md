📌 Como executar o projeto

Este projeto é um microblog fullstack, composto por backend e frontend, desenvolvido para execução local.

1. Banco de dados

O sistema utiliza PostgreSQL como banco principal.

Configure o arquivo .env dentro do backend com:

DATABASE_URL="postgresql://postgres:postgres@localhost:5432/microblog"

Você pode se basear no arquivo .env.example disponível no backend.

2. Backend

Para iniciar a API:

cd backend
npm install
npx prisma migrate dev --name init
npm run dev

A API ficará disponível em:

http://localhost:3333
http://localhost:3333/health
3. Frontend

Para iniciar a aplicação web:

cd frontend
npm install
npm run dev

O front estará rodando em:

http://localhost:5173
4. Execução completa (raiz do projeto)

Também é possível subir tudo de uma vez:

npm install
npm run dev

Esse comando inicia tanto o backend quanto o frontend simultaneamente.

🧠 Regras de negócio
Qualquer usuário pode visualizar posts e perfis.
Apenas usuários autenticados podem criar, editar e excluir seus próprios posts.
Todas as permissões são validadas no backend.
O frontend atua apenas como interface, sem responsabilidade de segurança.
📦 Build para produção

Para gerar versões otimizadas:

cd backend
npm run build
cd frontend
npm run build
📌 Sobre o projeto

Este projeto foi desenvolvido como um microblog fullstack, com foco em aprendizado de integração entre frontend e backend, autenticação e manipulação de posts.

A estrutura foi organizada em duas partes independentes (backend/ e frontend/), permitindo execução local simples e futura escalabilidade.

Última atualização: 2026