# MighT — app integrada (passos 1 a 6)

Aplicação web em React + Vite para criar um *Self MighT*, reconhecer pessoas da equipa e descobrir carreiras relacionadas com os seus talentos.

## Pré-requisitos

- Node.js 18 ou superior (recomendado: Node.js 20 LTS)
- npm
- Git

Confirme as instalações:

```bash
node --version
npm --version
git --version
```

## Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/lennonmuller/MightApp.git
cd MightApp
```

### 2. Instalar as dependências

Use `npm ci` para instalar exatamente as versões registadas no `package-lock.json`:

```bash
npm ci
```

Em alternativa:

```bash
npm install
```

## Executar em desenvolvimento

```bash
npm run dev
```

Abra a URL apresentada pelo terminal, normalmente:

```text
http://localhost:5173
```

O projeto também pode ser aberto na rede local:

```bash
npm run dev -- --host
```

## Gerar e testar a versão de produção

### Criar o build

```bash
npm run build
```

Os ficheiros otimizados serão gerados na pasta `dist/`.

### Testar localmente o build

```bash
npm run preview
```

Abra a URL indicada pelo terminal, normalmente:

```text
http://localhost:4173
```

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Serve localmente a versão de produção |

## Tecnologias

- React 18
- Vite 5
- JavaScript
- CSS
- `html-to-image`

## Estrutura principal

```text
MightApp/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── might.css
    ├── tags.pt.js
    ├── Step1Create.jsx
    ├── Step2Share.jsx
    ├── Step3Profile.jsx
    ├── Step4Card.jsx
    ├── Step5Discover.jsx
    ├── Step6Careers.jsx
    ├── assets/
    ├── data/
    └── lib/
```

## Fluxo da aplicação

1. Criar o *Self MighT*.
2. Partilhar o perfil.
3. Reconhecer MighTs de colegas.
4. Gerar e descarregar o cartão como PNG.
5. Descobrir pessoas e características semelhantes.
6. Explorar percursos e carreiras relacionadas com os talentos selecionados.

## Responsabilidades da equipa

- **Joana Sequeira (System Design Prompter):** paleta, tokens, estilo único das figuras MighT, layout do Card e copy de confiança (opt-in).
- **Lennon Santos (Frontend):** ecrãs mobile clicáveis do Passo 1 ao 6 sem becos sem saída, a partir do JSON mockado.
- **Banilson Zna (IA):** prompts em JSON para tagline/figura (Passo 1/3) e percurso e linha "porque encaixa em ti" (Passo 6), com fallback.
- **João Couto (Backend/Match):** API e regra dos 3 MighTs, pesos (contagem ÷ total) e percentagem de semelhança, somente com opt-in e primeiro nome.
- **Henrique Ferreira (Integração/Demo):** dados fictícios do Drive (30/90), download PNG, botão "Simular 3 MighTs", deploy na Vercel e check-ins aos 30', 40', 50' e 60'.

## Quem fez o quê no protótipo

- **Dev1:** `App.jsx` (shell, navegação), `Step1Create.jsx`, `Step2Share.jsx`, `tags.pt.js`, `might.css`.
- **Dev2:** `Step3Profile.jsx` (aceitar/recusar, desbloqueio com 3) e `Step4Card.jsx` (PNG com `html-to-image`).
- **Dev3:** `data/people.js`, `data/roles.js`, `data/tagLibrary.js`, usados em `Step5Discover.jsx` e `Step6Careers.jsx`.
- **Dev4:** schema `{ personalidade, poder, caracter }` e Botão Mágico ("+3 MighTs" no topo e "Simular 3 MighTs da sala" no passo 3).
- **Integração:** `lib/mightModel.js` (ponte entre chaves e fórmulas de peso/semelhança).
- **Login:** `Login.jsx` (entrar/criar conta). No protótipo, as contas são guardadas apenas no navegador com `localStorage`, sem servidor.

## Suposições e pontos pendentes

- As chaves das tags são alinhadas com o schema do protótipo; `personality/power/character` é convertido e `carater` é normalizado para `caracter`.
- O protótipo utiliza a paleta MighT (#753065, #144B86, #A7CDF3, #FFE5C7) e Mona Sans.
- "Developer" é apresentado como "Concretizador".
- O mapeamento visual atual é: Personalidade = Cabeça, Poder = Braços e Carácter = Corpo.
- `MightContext`, `aiService` e `CheckInTimer` estão descritos no protótipo, mas não estão ligados ao fluxo principal; o estado vive no `App`.
- A tabela tag-função em `roles.js` é uma hipótese da equipa, não a tabela oficial do Drive.
- A figura da Designer ainda não está ligada no cartão (`figureSrc: null`).

## Problemas comuns

### `node: command not found` ou `npm: command not found`

Instale o Node.js e reinicie o terminal. Confirme as versões:

```bash
node --version
npm --version
```

### Porta 5173 já está a ser utilizada

O Vite escolhe automaticamente outra porta disponível. Também é possível indicar uma porta:

```bash
npm run dev -- --port 3000
```

### Dependências incompatíveis ou instalação incompleta

Remova a instalação anterior e reinstale:

```bash
rm -rf node_modules
npm ci
```

No Windows PowerShell:

```powershell
Remove-Item -Recurse -Force node_modules
npm ci
```
