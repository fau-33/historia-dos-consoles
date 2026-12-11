<div align="center">

<img src="./assets/icon.png" alt="Ícone do app História dos Consoles" width="96" />

# 🎮 História dos Consoles

**Aplicativo mobile em React Native, Expo e TypeScript que apresenta a trajetória, especificações técnicas e jogos marcantes de três consoles icônicos: Xbox, PlayStation e Nintendo (NES).**

[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=111111)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Release v1.0.1](https://img.shields.io/badge/Release-v1.0.1-107C10?style=for-the-badge&logo=github&logoColor=white)](https://github.com/fau-33/historia-dos-consoles/releases/tag/v1.0.1)
[![License: MIT](https://img.shields.io/badge/License-MIT-555555?style=for-the-badge)](./LICENSE)

</div>

---

## 🖼️ Vitrine Visual das Plataformas

Cada aba do aplicativo adota a identidade visual de sua marca, combinando fotografia oficial do console, história, grade **Flexbox 2×2** de especificações técnicas, métricas do jogo destaque e conclusão.

<table>
  <thead>
    <tr>
      <th align="center" width="33%">
        <img src="./assets/icons/tabs/xbox.png" alt="Ícone Xbox" width="28" /><br />
        Xbox (2001)
      </th>
      <th align="center" width="33%">
        <img src="./assets/icons/tabs/playstation.png" alt="Ícone PlayStation" width="28" /><br />
        PlayStation (1994)
      </th>
      <th align="center" width="33%">
        <img src="./assets/icons/tabs/nintendo.png" alt="Ícone Nintendo" width="28" /><br />
        Nintendo / NES (1983)
      </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">
        <img src="./assets/consoles/xbox.jpg" alt="Xbox Original" width="230" />
      </td>
      <td align="center">
        <img src="./assets/consoles/ps1.jpg" alt="PlayStation 1" width="230" />
      </td>
      <td align="center">
        <img src="./assets/consoles/nes.jpg" alt="Nintendo Entertainment System" width="230" />
      </td>
    </tr>
    <tr>
      <td align="center">
        <img src="https://img.shields.io/badge/Tema-%23107C10-107C10?style=flat-square" alt="Cor Xbox #107C10" /><br />
        <sub><strong>Jogo destaque:</strong> O fenômeno Halo</sub>
      </td>
      <td align="center">
        <img src="https://img.shields.io/badge/Tema-%230022EE-0022EE?style=flat-square" alt="Cor PlayStation #0022EE" /><br />
        <sub><strong>Jogo destaque:</strong> Final Fantasy VII</sub>
      </td>
      <td align="center">
        <img src="https://img.shields.io/badge/Tema-%23D90416-D90416?style=flat-square" alt="Cor Nintendo #D90416" /><br />
        <sub><strong>Jogo destaque:</strong> Super Mario Bros</sub>
      </td>
    </tr>
  </tbody>
</table>

---

## 📦 Download & Demonstração

O aplicativo já está compilado como **APK instalável para Android** via **EAS Build** (`preview` / distribuição interna) e publicado oficialmente na Release `v1.0.1` (`versionCode 2`, com o novo ícone principal e ícone adaptativo):

| Recurso | Link Oficial |
| :--- | :--- |
| 📱 **Download direto do APK (Android)** | [historia-dos-consoles-v1.0.1.apk](https://github.com/fau-33/historia-dos-consoles/releases/download/v1.0.1/historia-dos-consoles-v1.0.1.apk) |
| 🏷️ **Página da Release `v1.0.1`** | [github.com/fau-33/historia-dos-consoles/releases/tag/v1.0.1](https://github.com/fau-33/historia-dos-consoles/releases/tag/v1.0.1) |
| ☁️ **Build no Expo (EAS)** | [expo.dev/accounts/flavio33/projects/historia-dos-consoles/builds/f6cb6ee1...](https://expo.dev/accounts/flavio33/projects/historia-dos-consoles/builds/f6cb6ee1-8e46-4328-b96e-fdaa20d78787) |

> **Dica de instalação no Android:** baixe o arquivo `.apk` diretamente no smartphone, toque para abrir e, caso solicitado, permita a instalação a partir de fontes desconhecidas.

---

## 📖 Sobre o Projeto

O **História dos Consoles** nasceu como um desafio prático de desenvolvimento mobile focado em:

- **Navegação por Abas (Bottom Tab Navigation):** alternância fluida entre as 3 plataformas (**Xbox**, **PlayStation** e **Nintendo**) com cabeçalho dedicado e ícones personalizados por plataforma.
- **Estilização Avançada com Flexbox:** construção de grades responsivas **2×2** (`flexDirection: 'row'`, `flexWrap: 'wrap'`, `justifyContent: 'space-between'`, `rowGap`) para exibir tanto especificações técnicas (CPU, GPU, RAM e Armazenamento) quanto marcos históricos do jogo destaque de cada console.
- **Arquitetura Componentizada e Limpa:** separação rigorosa entre conteúdo textual, mapeamento estático de assets, componentes de interface reutilizáveis e camada de navegação.

---

## 🧩 Funcionalidades & Arquitetura

Em vez de duplicar código entre as três telas, toda a interface é orientada a dados e composta por componentes reutilizáveis com **TypeScript em modo `strict`**:

- **`ConsoleScreen` (`src/components/ConsoleScreen.tsx`):** componente único que recebe `consoleId: 'xbox' | 'playstation' | 'nintendo'` e renderiza dinamicamente a tela rolável completa (História com foto em moldura branca, Especificações Técnicas, Jogo Destaque e Conclusão), com atributos de acessibilidade (`accessibilityRole="header"` e `accessibilityLabel`).
- **`InfoCardGrid` (`src/components/InfoCardGrid.tsx`):** container Flexbox responsável pela grade simétrica **2×2**, reutilizado nas seções de especificações e métricas de jogo.
- **`InfoCard` (`src/components/InfoCard.tsx`):** card temático colorido com ícone tintado em branco (`tintColor: '#FFFFFF'`), título em destaque e subtítulo centralizado.
- **Camada de Dados Tipada (`src/data/`):**
  - `consolesContent.ts` centraliza todos os textos e define os contratos `ConsoleId`, `SpecIconId`, `GameMetricIconId` e `ConsoleContent`.
  - `consoleAssets.ts` mapeia de forma estática e tipada (`Record<..., ImageSourcePropType>`) todas as fotos dos consoles, ícones das abas, ícones dos cards e cores de tema (`#107C10`, `#0022EE`, `#D90416`).
- **Navegação (`App.tsx`):** `SafeAreaProvider` + `NavigationContainer` + `createBottomTabNavigator<RootTabParamList>()` com rotas tipadas e componentes estáveis para cada aba.

```text
historia-dos-consoles/
├── App.tsx                       # Navegação Bottom Tabs (Xbox, PlayStation, Nintendo)
├── app.json                      # Configuração Expo (nome, ícone, package Android, EAS ID)
├── eas.json                      # Perfis do EAS Build (development, preview APK, production)
├── assets/
│   ├── consoles/                 # xbox.jpg, ps1.jpg, nes.jpg
│   └── icons/
│       ├── tabs/                 # xbox.png, playstation.png, nintendo.png
│       ├── specs/                # cpu.png, gpu.png, ram.png, hdd.png
│       └── game/                 # sales.png, revenue.png, approval.png, remake.png
└── src/
    ├── components/
    │   ├── ConsoleScreen.tsx     # Tela completa reutilizável por console
    │   ├── InfoCardGrid.tsx      # Grade Flexbox 2×2
    │   └── InfoCard.tsx          # Card colorido com ícone, título e subtítulo
    └── data/
        ├── consolesContent.ts    # Conteúdo estruturado e interfaces TypeScript
        └── consoleAssets.ts      # Mapa de imagens, ícones e temas de cor
```

---

## 🛠️ Tecnologias Utilizadas

- **[React Native](https://reactnative.dev/)** (`0.88.2`) — renderização nativa multiplataforma e layout Flexbox
- **[Expo](https://expo.dev/)** (`SDK 58`) — tooling, gerenciamento de assets e fluxo de desenvolvimento ágil
- **[TypeScript](https://www.typescriptlang.org/)** (`strict: true`) — tipagem estrita para rotas, dados e props de componentes
- **[React Navigation](https://reactnavigation.org/)** (`@react-navigation/native` + `@react-navigation/bottom-tabs`) — navegação inferior por abas e cabeçalhos
- **[React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context)** & **[React Native Screens](https://github.com/software-mansion/react-native-screens)** — suporte a áreas seguras e performance nativa
- **[EAS Build](https://docs.expo.dev/build/introduction/)** — compilação em nuvem do APK Android instalável
- **[ESLint (`eslint-config-expo`)](https://docs.expo.dev/guides/using-eslint/)** — padronização e qualidade de código

---

## 🚀 Como Rodar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) (LTS) e `npm`
- Aplicativo **Expo Go** instalado no smartphone (Android ou iOS) ou emulador configurado

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/fau-33/historia-dos-consoles.git
   cd historia-dos-consoles
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento do Expo:**
   ```bash
   npx expo start
   ```
   Escaneie o QR Code exibido no terminal com o **Expo Go** (ou pressione `a` para Android / `i` para iOS / `w` para Web).

### Scripts de validação e build

```bash
# Verificação de tipos TypeScript
npx tsc --noEmit

# Lint do projeto Expo
npx expo lint

# Gerar um novo APK instalável na nuvem via EAS
npx eas-cli@latest build --platform android --profile preview
```

---

## 📄 Licença

Este projeto está licenciado sob a licença MIT — consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.
