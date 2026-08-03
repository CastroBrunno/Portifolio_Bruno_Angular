# 🧑‍💻 Portfolio — Bruno Leandro de Castro Sousa

Portfólio pessoal desenvolvido em **Angular 17 + SCSS**, com componentes standalone e design dark mode.

---

## 🚀 Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) v18 ou superior
- Angular CLI instalado globalmente

### Instalar o Angular CLI (se ainda não tiver)
```bash
npm install -g @angular/cli
```

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar em modo desenvolvimento
```bash
ng serve
```

Acesse em: **http://localhost:4200**

### 3. Build para produção
```bash
ng build
```

Os arquivos gerados ficam em `dist/portfolio-bruno/`.

---

## 📁 Estrutura do projeto

```
src/
├── app/
│   ├── components/
│   │   ├── nav/          → Navegação fixa
│   │   ├── hero/         → Seção principal com foto
│   │   ├── about/        → Sobre mim
│   │   ├── cv/           → Download do currículo
│   │   ├── skills/       → Habilidades por categoria
│   │   ├── experience/   → Timeline de experiências
│   │   ├── education/    → Formação acadêmica
│   │   ├── projects/     → Cards de projetos
│   │   ├── contact/      → Links e redes sociais
│   │   └── footer/       → Rodapé
│   ├── app.component.ts
│   └── ...
├── styles.scss            → Variáveis globais e reset
└── index.html
```

---

## 🎨 Tecnologias
- Angular 17 (Standalone Components)
- SCSS (com CSS Variables)
- TypeScript
- DM Sans + Bebas Neue + Fira Code (Google Fonts)
