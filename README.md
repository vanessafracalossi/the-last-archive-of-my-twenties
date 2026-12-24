# The Last Archive of My Twenties

Website da exposição individual criada para celebrar os 30 anos da artista Vanessa Fracalossi. O projeto apresenta a mostra, o roteiro da noite, a confirmação de presença e a chamada para doação de memórias.

## Sobre

A página é organizada nas seguintes seções, nesta ordem:

- **Abertura:** grade de fotos com o título da mostra, uma breve apresentação e a data de abertura. As fotos são configuradas em `src/constants/photos.ts`.
- **Roteiro:** salas e experiências disponíveis durante a exposição.
- **Serviço:** local, horário e orientações para os convidados.
- **Confirmação de presença:** formulário de RSVP.
- **Acervo:** formulário para envio de fotografias (até 5 imagens de até 5MB cada).

Os dois formulários enviam os dados para Web Apps do Google Apps Script, configurados por variáveis de ambiente (veja abaixo).

## Tecnologias

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- ESLint e Prettier
- Vitest

## Como executar

Pré-requisitos: Node.js 22 (a mesma versão usada no CI) e npm.

```bash
npm install
cp .env.example .env.local   # e preencha as URLs
npm run dev
```

O Vite exibirá o endereço local da aplicação no terminal, normalmente em `http://localhost:5173`.

## Variáveis de ambiente

| Variável           | Uso                                                       |
| ------------------ | --------------------------------------------------------- |
| `VITE_ARCHIVE_URL` | URL do Web App que recebe as doações de imagens do acervo |
| `VITE_RSVP_URL`    | URL do Web App que recebe as confirmações de presença     |

Em desenvolvimento, defina as variáveis em `.env.local` (ignorado pelo git). No deploy, elas vêm das _variables_ do repositório no GitHub (`Settings → Secrets and variables → Actions → Variables`).

## Comandos disponíveis

```bash
npm run dev           # inicia o servidor de desenvolvimento
npm run build         # verifica os tipos e gera a versão de produção
npm run preview       # serve localmente a versão de produção
npm run lint          # verifica o código com ESLint
npm run format        # formata o código com Prettier
npm run format:check  # verifica a formatação sem alterar arquivos
npm test              # roda os testes uma vez
npm run test:watch    # roda os testes em modo observação
```

O deploy para o GitHub Pages roda lint, formatação, testes e build a cada push na `main`.

## Estrutura principal

```text
src/
├── assets/       # imagens e texturas da exposição
├── components/   # componentes reutilizáveis
│   ├── form/     # campos, botão de envio e feedback dos formulários
│   └── icons/    # ícones SVG
├── constants/    # dados do evento e limites dos formulários
├── hooks/        # hooks compartilhados (ex.: estado de envio)
├── sections/     # seções da página
├── services/     # comunicação com os Web Apps
├── types/        # tipos compartilhados
└── utils/        # funções utilitárias (datas, validação de arquivos)
```

## Configuração do evento

Os dados do evento ficam em `src/constants/event.ts`:

```ts
export const EVENT = {
  host: 'Vanessa / 30',
  date: new Date('2027-02-27T17:00:00-03:00'),
  timeZone: 'America/Sao_Paulo',
  entry: 'Entrada franca',
  address: 'Endereço a confirmar',
}
```

Os limites dos formulários (tamanho de texto, quantidade e tamanho de imagens, formatos aceitos) ficam em `src/constants/form.ts`.

## Licença

O código-fonte e a documentação deste projeto estão licenciados sob a licença MIT. Consulte o arquivo `LICENSE` para o texto completo.

Imagens da exposição, obras, identidade visual e fotografias pessoais não são concedidas sob a licença MIT para uso independente ou comercial.
