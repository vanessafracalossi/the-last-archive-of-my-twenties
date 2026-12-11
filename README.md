# The Last Archive of My Twenties

Website da exposição individual criada para celebrar os 30 anos da artista Vanessa Fracalossi. O projeto apresenta o acervo, o roteiro da noite, a confirmação de presença e a chamada para doação de memórias.

## Sobre

A página é organizada nas seguintes seções:

- **Arquivo da exposição:** apresentação da mostra e informações da abertura.
- **Serviço:** data, horário e orientações para os convidados.
- **Confirmação de presença:** formulário de RSVP.
- **Roteiro:** salas e experiências disponíveis durante a exposição.
- **Acervo:** formulário para envio de fotografias e memórias.

> Os formulários estão implementados como interface de demonstração; atualmente, os dados não são enviados a um servidor.

## Tecnologias

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- ESLint

## Como executar

Pré-requisitos: Node.js 20 ou superior e npm.

```bash
npm install
npm run dev
```

O Vite exibirá o endereço local da aplicação no terminal, normalmente em `http://localhost:5173`.

## Comandos disponíveis

```bash
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # gera a versão de produção
npm run preview  # serve localmente a versão de produção
npm run lint     # verifica o código com ESLint
```

## Estrutura principal

```text
src/
├── assets/       # imagens e texturas da exposição
├── components/   # componentes reutilizáveis e formulários
├── constants/    # configurações do evento
├── pages/        # seções da página
├── types/        # tipos compartilhados
└── utils/        # funções utilitárias
```

## Configuração do evento

Data e horário da abertura são definidos em `src/constants/event.ts`:

```ts
export const EVENT = {
  date: new Date('2027-02-27T17:00:00-03:00'),
  timeZone: 'America/Sao_Paulo',
}
```

O endereço ainda pode ser atualizado na seção de serviço em `src/pages/Service.tsx`.

## Licença

O código-fonte e a documentação deste projeto estão licenciados sob a licença MIT. Consulte o arquivo `LICENSE` para o texto completo.

Imagens da exposição, obras, identidade visual e fotografias pessoais não são concedidas sob a licença MIT para uso independente ou comercial.