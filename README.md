# SCRIPTS-INSTAGRAM

![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?logo=javascript&logoColor=black)
![Plataforma](https://img.shields.io/badge/Instagram-Web-E4405F?logo=instagram&logoColor=white)
![Dependências](https://img.shields.io/badge/Dependências-0-2ea44f)
![Status](https://img.shields.io/badge/Teste%20real-Pendente-yellow)

Coleção de scripts JavaScript para gerenciamento da própria conta do Instagram.

## Scripts disponíveis

| Script | Descrição |
| --- | --- |
| [unfollow-nao-seguidores.js](./unfollow-nao-seguidores.js) | Identifica contas que você segue e que não seguem você de volta; permite deixar de segui-las após confirmação. |

## Como utilizar

1. Abra o [Instagram](https://www.instagram.com/) no navegador e entre na sua própria conta.
2. Leia o [código-fonte](./unfollow-nao-seguidores.js) antes de executar.
3. Abra as ferramentas do desenvolvedor (F12), na aba Console.
4. Cole o código revisado e execute.
5. Confira a lista e confirme apenas se concordar com os perfis selecionados.

## Configuração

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
└── unfollow-nao-seguidores.js
```
