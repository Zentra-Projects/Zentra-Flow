# Zentra-Flow

![Zentra-Flow](./assets/cover.svg)

**Social workflow toolkit** · Zentra Projects

![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?logo=javascript&logoColor=black)
![Plataforma](https://img.shields.io/badge/Instagram-Web-E4405F?logo=instagram&logoColor=white)
![Dependências](https://img.shields.io/badge/Dependências-0-2ea44f)
![Status](https://img.shields.io/badge/Teste%20real-Pendente-yellow)

Coleção de scripts JavaScript para gerenciamento da própria conta do Instagram.

## Violentmonkey — versão experimental 0.2.0

[![Instalar userscript](https://img.shields.io/badge/Violentmonkey-Instalar-5B65D8)](https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/feat/violentmonkey/instagram-toolkit.user.js)

1. Instale o [Violentmonkey](https://violentmonkey.github.io/).
2. Revise o [userscript](./instagram-toolkit.user.js) e abra o link de instalação acima.
3. Confirme a instalação na extensão, abra o Instagram Web e recarregue a página.
4. Clique em **Zentra-Flow**, no canto inferior direito, ou abra o comando pelo menu do Violentmonkey.
5. Selecione uma ferramenta. Nenhuma consulta, publicação ou alteração de seguidores é iniciada automaticamente.

O arquivo único reúne as quatro ferramentas originais. As menções são preparadas localmente, sem envio automático; o unfollow exige confirmação e tem limite de 10 por execução nesta edição. O painel registra o andamento. Os scripts de console permanecem inalterados; o original de unfollow atualmente declara 300, em divergência com a documentação.

A edição experimental é instalada pela branch `feat/violentmonkey`. As URLs de atualização desta edição apontam para a branch experimental. O script utiliza apenas a permissão de menu do Violentmonkey, não carrega bibliotecas remotas e não envia credenciais a terceiros. As funções de exportação e unfollow continuam dependendo das APIs internas e da sessão do Instagram. A injeção no contexto de página pode ser afetada por CSP e pelo navegador. A sintaxe JavaScript foi verificada; testes reais no Instagram e no Violentmonkey estão pendentes. Respeite os limites e termos da plataforma.

## Identidade visual

![Logo](./assets/logo.svg)

Material UX, Liquid Glass, Dynamic Island com status contextual, ícones SVG locais, cards responsivos e suporte a movimento reduzido. Paleta: `#0B0D14`, `#161B26`, `#312E81`, `#3B82F6`, `#8B5CF6`, `#EC4899` e `#A5B4FC`. A capa ilustra as quatro ferramentas existentes.

## Scripts disponíveis

| Script | Descrição |
| --- | --- |
| [unfollow-nao-seguidores.js](./unfollow-nao-seguidores.js) | Identifica contas que você segue e que não seguem você de volta; permite deixar de segui-las após confirmação. |
| [mencionar-post.js](./mencionar-post.js) | Prepara menções selecionadas para legendas. |
| [mencionar-story.js](./mencionar-story.js) | Prepara menções selecionadas para Stories. |
| [exportar-seguidores.js](./exportar-seguidores.js) | Gera o arquivo followers_1.json da própria conta, sem modificar seguidores. |

## Como utilizar (unfollow)

1. Abra o [Instagram](https://www.instagram.com/) no navegador e entre na sua própria conta.
2. Leia o [código-fonte](./unfollow-nao-seguidores.js) antes de executar.
3. Abra as ferramentas do desenvolvedor (F12), na aba Console.
4. Cole o código revisado e execute.
5. Confira a lista e confirme apenas se concordar com os perfis selecionados.

## Exportar seguidores em JSON

- Entre na sua própria conta em https://www.instagram.com/.
- Revise e execute [exportar-seguidores.js](./exportar-seguidores.js) no console do navegador.
- Confirme a exportação. O navegador gera `followers_1.json` quando a paginação termina sem erros detectados.
- Confira a quantidade com o perfil e selecione o arquivo nos scripts de menções.

A exportação usa a API interna do Instagram exclusivamente para leitura, interrompe em caso de erro e não salva resultados parciais quando detecta uma falha. O arquivo contém nomes de usuário e links dos perfis, sem credenciais ou timestamps inventados. Não foi testado em uma sessão real; a API pode mudar, omitir registros ou impor restrições. A exportação oficial pela Central de Contas continua sendo uma alternativa.

## Menções em posts e Stories

1. Gere `followers_1.json` com o script de exportação acima ou exporte os dados de seguidores e seguidos em JSON pela Central de Contas.
2. Caso use a exportação oficial, extraia o ZIP e localize os arquivos `followers_1.json`, `followers_2.json` (se houver), ou `followers.json`.
3. Abra o Instagram e execute o script correspondente no console, após revisar o código.
4. Importe os arquivos de seguidores no painel visual. Os dois scripts embaralham os perfis e preselecionam automaticamente o grupo atual. Revise as caixas de seleção, use a busca dentro do grupo e copie somente as menções pertinentes. Avance ou volte entre os grupos; o botão Sortear novamente reinicia a distribuição aleatória.
5. Confirme e copie o texto. Para posts, cole na legenda. Para Stories, adicione cada @ no editor e selecione a conta sugerida para ativar a menção.

Os scripts de menções não fazem requisições de rede, não publicam automaticamente e não garantem notificações; as preferências de privacidade das contas continuam válidas. Os arquivos são processados localmente. O limite local de seleção é de 10 para posts e 20 para Stories. O sorteio altera a ordem de exibição e preseleciona o grupo atual; não publica, não ativa menções automaticamente e não garante notificações. Os grupos não têm duplicatas dentro de cada sorteio; ao sortear novamente, perfis podem reaparecer. Utilize para menções pertinentes, sem spam. A exportação representa o momento em que foi gerada.

Referência: [Instagram — menções em Stories](https://en-gb.facebook.com/business/news/instagram/boomerang-mentions-in-stories).

## Configuração (unfollow)

| Variável | Padrão |
| --- | --- |
| `LIMITE` | 10 perfis por execução |
| `INTERVALO` | 5000 ms entre ações |

## Funcionamento

```mermaid
flowchart TD
 A[Verificar sessão] --> B[Listar seguidores e seguidos]
 B --> C[Comparar listas]
 C --> D[Exibir candidatos]
 D --> E{Confirmar?}
 E -->|Sim| F[Executar lote]
 E -->|Não| G[Cancelar]
 F --> H[Verificar resposta]
 H -->|Erro| I[Interromper]
 H -->|Sucesso| J[Registrar resultado]
```

## Privacidade e limitações

- Execute somente na sua própria conta.
- O código não envia credenciais a serviços externos.
- A operação usa endpoints internos do Instagram, sujeitos a alterações e restrições.
- A comparação depende da integridade das listas retornadas; confira todos os candidatos.
- Não há garantia contra limitações de conta. Respeite os termos da plataforma.
- O script não foi validado em uma sessão real do Instagram.
- Não há instalação de pacotes nem dependências externas para executar o script.

## Estrutura

```text
SCRIPTS-INSTAGRAM/
├── README.md
├── instagram-toolkit.user.js
├── exportar-seguidores.js
├── mencionar-post.js
├── mencionar-story.js
└── unfollow-nao-seguidores.js
```
