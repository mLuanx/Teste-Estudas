# Eh o Estudas

Aplicativo PWA de estudos gamificados para o cargo de **Agente Administrativo da Polícia Rodoviária Federal**. A estrutura de disciplinas usa como referência histórica o edital de 2014; não representa edital futuro.

## Requisitos
- Node.js 20 ou superior
- npm

## Executar no Windows
1. Extraia o ZIP.
2. Abra a pasta `eh-o-estudas` no VS Code ou terminal.
3. Execute:
   ```bash
   npm install
   npm run dev
   ```
4. Abra o endereço local mostrado pelo Vite (normalmente `http://localhost:5173`).

## Gerar versão de produção
```bash
npm run build
npm run preview
```
A pasta `dist` conterá a versão compilada.

## Instalar no Android
A instalação PWA exige hospedagem HTTPS (ou localhost para desenvolvimento). Publique o conteúdo de `dist` em um serviço de hospedagem estática HTTPS. Abra o endereço no Chrome Android, use o menu do navegador e escolha **Instalar app** ou **Adicionar à tela inicial**. Abra uma vez com internet para preencher o cache offline.

## Funcionalidades implementadas
- Dashboard com XP, nível, sequência diária e aproveitamento.
- Banco local com 61 questões autorais de treinamento (50 múltipla escolha + 11 verdadeiro/falso), distribuídas nas cinco disciplinas.
- Quiz com alternativas embaralhadas e gabarito preservado; evita repetir questões até esgotar o conjunto selecionado.
- Verdadeiro/Falso com afirmações e feedback visual.
- Palavra-chave com tamanho dinâmico, seis tentativas e feedback estilo Wordle, contabilizando corretamente letras repetidas (excedentes ficam cinzas).
- Forca com letras corretas e erradas separadas, desenho progressivo, fim de jogo e nova rodada.
- Simulado configurável de 10, 20, 30 ou 40 questões, marcação para revisão e resultado.
- Caderno de erros com contagem e opção de marcar como aprendido.
- Estatísticas por disciplina.
- Persistência local e cache PWA básico.

## Conteúdo e fontes
Todas as questões incluídas nesta primeira entrega são **autorais**, não são reproduções de provas oficiais e não devem ser confundidas com questões já cobradas. Foram elaboradas para treino introdutório com base em conceitos gerais e referências normativas. Consulte sempre a legislação atualizada e o edital vigente. A lista de disciplinas segue a referência histórica do edital de Agente Administrativo da PRF de 2014.

## Limitações conhecidas desta versão
- O progresso é salvo no armazenamento local do navegador; não há sincronização entre dispositivos nem exportação/importação ainda.
- O simulado nesta versão não tem cronômetro, e a correção é exibida no resumo via pontuação, sem relatório detalhado de cada item após finalizar.
- O banco é uma base inicial de 60 questões autorais, não um banco extenso de questões oficiais. A expansão deve ser feita com curadoria e fontes identificadas.
- O service worker aplica cache runtime dos recursos acessados; a primeira visita deve ocorrer online. Em hospedagem, configure fallback SPA para `/`.
- A tela de simulados usa questões de múltipla escolha; o modo histórico de prova 2014 ainda não reproduz integralmente o caderno original nem sua distribuição exata.

## Observação de privacidade
Os dados ficam no dispositivo, no `localStorage` do navegador. Limpar os dados do site pode apagar o progresso.

## Correção da versão 1.1.0
- O feedback da Palavra-chave agora contabiliza as ocorrências disponíveis de cada letra: primeiro marca as letras na posição exata; depois colore como presente apenas as ocorrências restantes. Letras repetidas excedentes ficam cinzas.
- Testes específicos dessa regra: `npm run test:content` (inclui `scripts/word-logic-check.mjs`).


## Atualizações da versão 1.2

- O menu lateral no celular fecha ao tocar no fundo/área externa do menu.
- O encerramento do simulado abre uma tela de revisão; questões erradas ficam destacadas em vermelho, com resposta marcada, gabarito e explicação.
- A tela de revisão oferece acesso ao caderno de erros e botão para iniciar um novo simulado.
- Novas tentativas priorizam questões ainda não utilizadas em simulados anteriores; quando o banco restante não é suficiente, o conjunto é renovado e embaralhado.
- O progresso separa questões, acertos e erros de simulados das demais atividades.
- O título do documento é definido como “Eh o estudas”.

Execute `npm run test:content` para rodar também as verificações estáticas dos novos comportamentos.


**Build de produção:** não foi possível validar neste ambiente porque `npm install` excedeu o tempo disponível e as dependências (React/Vite/TypeScript) não ficaram instaladas. Execute `npm install` no seu computador antes de `npm run build`.
