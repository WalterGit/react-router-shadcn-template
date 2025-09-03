# React Router v7 + shadcn/ui Template 🚀

Um template moderno e pronto para produção com React Router v7, TypeScript, Tailwind CSS e shadcn/ui.

[![Use this template](https://img.shields.io/badge/Use%20this%20template-2ea44f?style=for-the-badge)](https://github.com/new?template_name=react-router-shadcn-template&template_owner=SEU-USUARIO)

## ✨ Features Incluídas

- 🚀 **React Router v7** com SSR configurado
- 💎 **TypeScript** com modo strict
- 🎨 **Tailwind CSS v4** com CSS variables
- 🧩 **shadcn/ui** componentes prontos (New York style)
- 🌙 **Dark Mode** completo com persistência em localStorage
- ⚡ **Biome** para linting e formatação rápida
- 📁 **Flat Routes** convenção de roteamento
- 🔥 **HMR** Hot Module Replacement
- 📦 **Build otimizado** para produção

## 🚀 Como Usar Este Template

### 1. Crie um novo repositório usando o template

Clique no botão "Use this template" no GitHub ou use:

```bash
# Com degit
npx degit seu-usuario/react-router-shadcn-template meu-app

# Ou clone direto
git clone https://github.com/seu-usuario/react-router-shadcn-template.git meu-app
cd meu-app
rm -rf .git && git init
```

### 2. Instale as dependências

```bash
pnpm install
# ou npm install / yarn install
```

### 3. Inicie o desenvolvimento

```bash
pnpm dev
```

Aplicação disponível em `http://localhost:5173`

## 📝 Scripts Disponíveis

```bash
pnpm dev        # Servidor de desenvolvimento
pnpm build      # Build de produção
pnpm start      # Rodar build de produção
pnpm typecheck  # Verificar tipos TypeScript
pnpm lint       # Verificar código com Biome
pnpm lint:fix   # Corrigir problemas automaticamente
pnpm format     # Formatar código
```

## 📂 Estrutura do Projeto

```
app/
├── components/
│   ├── ui/           # Componentes shadcn/ui
│   └── *.tsx         # Seus componentes
├── routes/
│   └── _dashboard+/  # Exemplo de rota com layout
├── lib/
│   └── utils.ts      # Utilitários (cn, etc)
├── hooks/            # Custom hooks
└── app.css          # Estilos globais
```

## 🎨 Personalizando o Template

### Temas
- Edite as variáveis CSS em `app/app.css`
- Use o [shadcn/ui themes](https://ui.shadcn.com/themes) para gerar novos temas

### Adicionar Componentes
```bash
# Use o shadcn/ui CLI (em breve)
# Por enquanto, copie de https://ui.shadcn.com/docs/components
```

### Rotas
Crie arquivos em `app/routes/` seguindo a convenção flat routes:
- `about.tsx` → `/about`
- `blog.index.tsx` → `/blog`
- `blog.$slug.tsx` → `/blog/:slug`
- `_dashboard+/settings.tsx` → `/settings` (com layout)

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir features
- Enviar PRs

## 📄 Licença

MIT

---

Feito com ❤️ para a comunidade React Router
