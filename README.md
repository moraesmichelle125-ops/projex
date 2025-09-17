# 🏗️ Projex Integra - Sistema de Gestão de Documentos Técnicos

Sistema completo de gestão de documentos técnicos com chat inteligente, visualizador PDF e autenticação segura.

## 🚀 Funcionalidades

### 🔐 **Sistema de Autenticação**
- Login seguro com validação
- Interface profissional com cores da marca Projex Integra
- Proteção de rotas e sessões

### 💬 **Chat Inteligente com IA**
- **Áreas Especializadas**: Hidráulico, Elétrico, Estrutural, Arquitetônico, Relatórios, Administrativo
- **Detecção Automática**: Anexa documentos técnicos relevantes automaticamente
- **Funcionalidade de Voz**: Gravação e transcrição (simulada)
- **Anexar Documentos**: Upload de PDFs e DWGs
- **Histórico Completo**: Salva e restaura conversas anteriores

### 📄 **Visualizador PDF Completo**
- **Zoom Avançado**: Controles precisos de zoom
- **Busca Inteligente**: Localiza texto em documentos
- **Marcadores**: Sistema de bookmarks
- **Compartilhamento**: Funcionalidades sociais
- **Navegação**: Controles de página intuitivos

### 💾 **Persistência de Dados**
- **Histórico de Conversas**: Armazenamento local automático
- **Títulos Inteligentes**: Geração automática baseada no conteúdo
- **Timestamps**: Data e hora de todas as interações
- **Gestão de Sessões**: Criar, carregar e excluir conversas

## 🎨 **Design**

### **Cores da Marca Projex Integra:**
- **Azul Marinho**: `#1e3a8a` (Primary)
- **Verde**: `#22c55e` (Accent)
- **Interface Responsiva**: Otimizada para desktop e mobile
- **Design Profissional**: Interface limpa e moderna

## 📱 **Mobile-First**
- **Totalmente Responsivo**
- **Touch-Friendly**
- **PWA Ready**: Pode ser instalado como app
- **Navegação Mobile**: Menu lateral deslizante

## 🛠️ **Tecnologias**

- **React 18** + **TypeScript**
- **Tailwind CSS v4** (design system customizado)
- **Radix UI** (componentes acessíveis)
- **Lucide React** (ícones)
- **Vite** (build tool)

## 🚀 **Como Executar**

### **Instalação:**
```bash
npm install
```

### **Desenvolvimento:**
```bash
npm run dev
```

### **Build para Produção:**
```bash
npm run build
```

### **Preview da Build:**
```bash
npm run preview
```

## 📁 **Estrutura do Projeto**

```
src/
├── App.tsx                 # Aplicação principal e roteamento
├── components/
│   ├── LoginScreen.tsx     # Tela de autenticação
│   ├── ChatScreen.tsx      # Interface de chat com IA
│   ├── PDFViewer.tsx       # Visualizador de documentos
│   └── ui/                 # Componentes de interface (Radix UI)
├── styles/
│   └── globals.css         # Estilos globais e tema
└── guidelines/
    └── Guidelines.md       # Diretrizes do projeto
```

## 🔧 **Configuração**

### **Variáveis de Ambiente:**
```env
# Adicione suas configurações aqui
VITE_API_URL=sua_api_url
```

### **Deploy:**

**Vercel (Recomendado):**
```bash
npm run build
# Upload para vercel.com
```

**Netlify:**
```bash
npm run build
# Upload da pasta dist/
```

## 🎯 **Funcionalidades Implementadas**

### ✅ **Sistema de Chat:**
- [x] Interface de chat responsiva
- [x] Seleção de áreas técnicas
- [x] Detecção automática de projetos
- [x] Anexo automático de documentos
- [x] Histórico de conversas
- [x] Persistência no localStorage

### ✅ **Visualizador PDF:**
- [x] Controles de zoom
- [x] Busca de texto
- [x] Sistema de marcadores
- [x] Navegação de páginas
- [x] Funcionalidades de compartilhamento

### ✅ **Sistema de Autenticação:**
- [x] Tela de login
- [x] Validação de formulários
- [x] Proteção de rotas
- [x] Logout seguro

## 🤝 **Contribuição**

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 **Licença**

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 **Desenvolvido por**

Sistema desenvolvido para Projex Integra - Gestão de Documentos Técnicos

---

**🌟 Star este repositório se foi útil para você!**