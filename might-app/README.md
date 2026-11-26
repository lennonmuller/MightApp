# MighT — app integrada (passos 1 a 6)

```bash
npm install
npm run dev      # abre http://localhost:5173
# Versão já compilada na pasta dist/ (servir com: npx vite preview)
```

## Quem fez o quê
- **Dev1**: `App.jsx` (shell, navegação), `Step1Create.jsx`, `Step2Share.jsx`, `tags.pt.js`, `might.css`
- **Dev2**: `Step3Profile.jsx` (aceitar/recusar, desbloqueio com 3), `Step4Card.jsx` (PNG com html-to-image)
- **Dev3**: `data/people.js`, `data/roles.js`, `data/tagLibrary.js` → usados em `Step5Discover.jsx` e `Step6Careers.jsx` (criados na integração)
- **Dev4**: schema `{ personalidade, poder, caracter }`, Botão Mágico ("+3 MighTs" no topo / "Simular 3 MighTs da sala" no passo 3)
- **Integração**: `lib/mightModel.js` (ponte entre chaves e fórmulas de peso/semelhança)

- **Login**: `Login.jsx` (entrar/criar conta). Demo: contas guardadas só no browser (localStorage), sem servidor.

## Suposições (rever)
- Chaves das tags alinhadas com o schema do Dev4: Dev1 (`personality/power/character`) é convertido; Dev2 `carater` → `caracter`.
- Dev2 recolorido para a paleta MighT (#753065, #144B86, #A7CDF3, #FFE5C7) e Mona Sans.
- "Developer" → "Concretizador". Partes do corpo: Personalidade=Cabeça, Poder=Braços, Carácter=Corpo (mapeamento a confirmar).
- MightContext, aiService e CheckInTimer do Dev4 não foram ligados (estavam só descritos em markdown); o estado vive no App. A frase "Porque encaixa em ti" é um template local.
- Tabela tag-função (roles.js) é hipótese da equipa, não a oficial do Drive.
- Figura da Designer ainda não ligada no cartão (`figureSrc: null`).
