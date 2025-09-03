#!/bin/bash

# Script para criar novo projeto baseado neste template

if [ -z "$1" ]; then
  echo "Uso: ./create-new-project.sh nome-do-projeto"
  exit 1
fi

PROJECT_NAME=$1
TEMPLATE_DIR=$(pwd)

echo "🚀 Criando novo projeto: $PROJECT_NAME"

# Cria novo diretório
cd ..
cp -r "$TEMPLATE_DIR" "$PROJECT_NAME"
cd "$PROJECT_NAME"

# Limpa arquivos desnecessários
rm -rf .git node_modules build .react-router
rm -f create-new-project.sh pnpm-lock.yaml

# Atualiza package.json com novo nome
sed -i '' "s/\"name\": \"tintas-prontas\"/\"name\": \"$PROJECT_NAME\"/" package.json

# Inicializa git
git init
git add .
git commit -m "Initial commit from template"

# Instala dependências
echo "📦 Instalando dependências..."
pnpm install

echo "✅ Projeto criado com sucesso!"
echo "📂 Navegue para: cd ../$PROJECT_NAME"
echo "🔧 Execute: pnpm dev"