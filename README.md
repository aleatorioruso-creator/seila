## Loterias BR — MVP
Um MVP minimalista e bonito para exibir **resultados das loterias brasileiras** (CAIXA) com **UI em Next.js + Tailwind** e **provider pluggável** (mock por padrão; você troca para `caixa` quando quiser). Ideal para abrir no Cursor/VSCode e já rodar.

### 1) Requisitos
- Node 18+
- PNPM ou NPM/Yarn (use o que preferir)

### 2) Como usar (5 passos)
```bash
# 1) Crie o projeto
mkdir loterias-br && cd loterias-br

# 2) Salve estes arquivos mantendo a mesma estrutura de pastas
# (Cole o conteúdo deste documento em arquivos com os nomes indicados)

# 3) Instale deps
pnpm install    # ou: npm install / yarn

# 4) Rodar em dev
pnpm dev        # http://localhost:3000

# 5) (Opcional) Usar provider real (CAIXA)
#   Em dev, se houver erro de certificado, rode com:
#   NODE_TLS_REJECT_UNAUTHORIZED=0 pnpm dev
#   e mude PROVIDER=caixa no .env.local

# 6) (Novo) Validar fixtures e provider-mock
pnpm test
```

### 3) Providers
- `mock` (default): usa fixtures locais para você ver a UI funcionando já.
- `caixa`: usa endpoints JSON do site das Loterias CAIXA (somente server-side). Em produção, **não** use `NODE_TLS_REJECT_UNAUTHORIZED=0`.

### 4) Aviso
Este app **não realiza apostas**. Exibe resultados públicos e informa calendário de sorteios. Verifique termos de uso dos dados oficiais.

### 5) Troubleshooting
- **SyntaxError ao importar JSON**: normalmente é **JSON inválido** (ex.: vírgula extra). Rode `pnpm test` — os testes agora validam todas as fixtures.
- **Alias `@/` não resolve**: confirme o `tsconfig.json` com `baseUrl` e `paths` (já incluído).