# INDEXA - Sistema de Prontuários Médicos SOAP

Aplicação completa em React + Vite para gerenciamento de prontuários médicos estruturados pelo método SOAP, com autenticação e banco de dados local.

## 📋 Estrutura do Projeto

```
indexa-app/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── PatientsList.jsx
│   │   ├── PatientsList.css
│   │   ├── PatientDetail.jsx
│   │   ├── PatientDetail.css
│   │   ├── RecordDetail.jsx
│   │   └── RecordDetail.css
│   ├── components/
│   │   ├── Header.jsx
│   │   └── Header.css
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── vite.config.js
├── package.json
├── db.json
└── README.md
```

## 🚀 Instalação e Execução

### 1. Instalar dependências

```bash
npm install
```

### 2. Iniciar o servidor JSON (em um terminal)

```bash
npm run server
```

Isto iniciará o json-server na porta 3001

### 3. Iniciar o servidor de desenvolvimento (em outro terminal)

```bash
npm run dev
```

Acesse http://localhost:5173

## 🔐 Credenciais de Acesso

**Email:** doctor@indexa.com  
**Senha:** senha123

## 📱 Funcionalidades

### 1. **Autenticação** (Login)

- Login com email e senha
- Validação de credenciais contra banco de dados
- Armazenamento de usuário em localStorage
- Rota protegida para usuários autenticados

### 2. **Listagem de Pacientes**

- Visualizar todos os pacientes cadastrados
- Busca por nome ou telefone
- Estatísticas (total de pacientes, atendidos hoje)
- Acesso rápido ao histórico de prontuários

### 3. **Detalhes do Paciente**

- Informações completas do paciente
- Histórico de prontuários
- Opção de criar novo prontuário
- Acesso aos prontuários existentes

### 4. **Prontuário SOAP**

- **S (Subjetivo):** Sintomas relatados pelo paciente
- **O (Objetivo):** Achados do exame físico
- **A (Avaliação):** Diagnóstico e impressão clínica
- **P (Plano):** Conduta terapêutica e orientações
- Editar prontuários existentes
- Imprimir prontuários

## 🛢️ Banco de Dados (db.json)

O arquivo `db.json` contém:

### Users

```json
{
  "id": 1,
  "email": "doctor@indexa.com",
  "password": "senha123",
  "nome": "Dr. Roberto Almeida",
  "crm": "123456",
  "especialidade": "Medicina Geral"
}
```

### Patients

- Maria Silva Santos
- João Pedro Oliveira
- Ana Carolina Costa
- Carlos Eduardo Souza

### Records

- Prontuários SOAP associados aos pacientes

## 🔌 API Endpoints

### Autenticação

- `GET /users` - Listar usuários (para login)

### Pacientes

- `GET /patients` - Listar todos
- `GET /patients/:id` - Obter um paciente
- `POST /patients` - Criar novo
- `PUT /patients/:id` - Atualizar
- `DELETE /patients/:id` - Deletar

### Prontuários

- `GET /records` - Listar todos
- `GET /records/:id` - Obter um prontuário
- `POST /records` - Criar novo
- `PUT /records/:id` - Atualizar
- `DELETE /records/:id` - Deletar

## 🎨 Design e Cores

- **Cor Primária:** #20a39f (Teal)
- **Fundo:** #f5f7fa
- **Texto:** #1a2d3a
- **Secundária:** #4a90e2 (Azul)
- **Sucesso:** #7ed321 (Verde)
- **Aviso:** #f5a623 (Laranja)

## 📦 Build para Produção

```bash
npm run build
```

Gera pasta `dist/` com arquivos otimizados.

## 🌐 Deploy

A aplicação pode ser deployada em:

- Vercel
- Netlify
- GitHub Pages
- Any Node.js server

## 📝 Notas Técnicas

- **React 18.2** com Hooks
- **React Router v6** para navegação
- **Axios** para requisições HTTP
- **JSON Server** como banco de dados local
- **Vite** para build super rápido
- **CSS3** com variáveis customizadas

## 🔒 Segurança

⚠️ **IMPORTANTE:** Este é um projeto de demonstração. Para produção:

- Implementar autenticação segura (JWT/OAuth)
- Usar banco de dados real (PostgreSQL, MongoDB)
- Adicionar validação backend
- Implementar CORS adequado
- Criptografar senhas (bcrypt)

## 📄 Licença

Projeto desenvolvido para fins educacionais.

---

**Desenvolvido com ❤️ para profissionais da saúde**
