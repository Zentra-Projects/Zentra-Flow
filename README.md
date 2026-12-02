<div align="center">

<a href="https://github.com/Zentra-Projects/Zentra-Flow"><img src="https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/main/assets/cover.svg" alt="Zentra Flow Studio — Social Workspace" width="100%"></a>

# ZENTRA FLOW STUDIO

**SOCIAL WORKSPACE · LOCAL FIRST**

*Controle sua conta. Organize seu fluxo. Trabalhe com simplicidade.*

[![Zentra Projects](https://img.shields.io/badge/ZENTRA-PROJECTS-312E81?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Zentra-Projects)
[![Versão](https://img.shields.io/badge/VERSÃO-0.3.0-7C3AED?style=for-the-badge)](https://github.com/Zentra-Projects/Zentra-Flow/tree/feat/violentmonkey)
[![Instalação](https://img.shields.io/badge/INSTALAR-VIOLENTMONKEY-3B82F6?style=for-the-badge&logo=javascript&logoColor=white)](https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/main/instagram-toolkit.user.js)

[![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-DOM-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/API/Document_Object_Model)
[![CSS3](https://img.shields.io/badge/CSS3-UI-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![SVG](https://img.shields.io/badge/SVG-Vetorial-FFB13B?style=flat-square&logo=svg&logoColor=black)](https://developer.mozilla.org/docs/Web/SVG)
[![Instagram](https://img.shields.io/badge/Instagram-Web-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/)
[![Dependências](https://img.shields.io/badge/Dependências-0-22C55E?style=flat-square)](https://github.com/Zentra-Projects/Zentra-Flow/tree/feat/violentmonkey)
[![Homologação](https://img.shields.io/badge/Teste%20real-Pendente-F59E0B?style=flat-square)](https://github.com/Zentra-Projects/Zentra-Flow/pull/1)

[Visão geral](#01--visão-geral) · [Módulos](#02--módulos) · [Instalação](#03--instalação) · [Arquitetura](#05--arquitetura) · [Segurança](#08--segurança-e-privacidade) · [Changelog](#10--changelog)

</div>

---

## 01 / VISÃO GERAL

**Zentra-Flow** é o toolkit independente da Zentra Projects para organização da própria conta no Instagram Web. A edição userscript integra ferramentas em um painel flutuante, sem exigir a abertura do console a cada utilização.

> [!IMPORTANT]
> A versão **0.3.0** está publicada na `main`, com a edição de homologação sincronizada. Os scripts avulsos legados são distintos do userscript integrado. A sintaxe do userscript foi validada, mas a integração com uma sessão real do Instagram ainda não foi homologada.

## 02 / MÓDULOS

| Módulo | Função | Controle |
| :--- | :--- | :--- |
| ![JSON](https://img.shields.io/badge/01-EXPORTAR-3B82F6?style=flat-square) | Exportação e armazenamento local de seguidores | Leitura após confirmação |
| ![Perfis](https://img.shields.io/badge/02-NÃO%20SEGUIDORES-8B5CF6?style=flat-square) | Comparação local de seguidores e seguidos | Consulta e revisão individual, sem unfollow automático |
| ![Posts](https://img.shields.io/badge/03-POSTS-EC4899?style=flat-square) | Preparação de menções para comentários | Seleção, cópia e registro manual |
| ![Stories](https://img.shields.io/badge/04-STORIES-6366F1?style=flat-square) | Preparação de menções para Stories | Seleção e cópia manual |

O painel registra o andamento de exportação e verificação. Nenhuma ação de conta é iniciada ao carregar a página. As ferramentas de menções processam arquivos locais, sem publicar nem enviar notificações automaticamente.

## 03 / INSTALAÇÃO

<div align="center">

<a href="https://violentmonkey.github.io/"><img src="https://img.shields.io/badge/01-OBTER%20VIOLENTMONKEY-161B26?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="Obter Violentmonkey"></a>
<a href="https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/main/instagram-toolkit.user.js"><img src="https://img.shields.io/badge/02-INSTALAR%20ZENTRA--FLOW-7C3AED?style=for-the-badge&logo=github&logoColor=white" alt="Instalar Zentra-Flow"></a>

</div>

1. Instale o Violentmonkey em um navegador compatível.
2. Revise o [código-fonte da versão principal](https://github.com/Zentra-Projects/Zentra-Flow/blob/main/instagram-toolkit.user.js) e abra o link de instalação.
3. Confirme no gerenciador de userscripts. Se tiver uma versão anterior, desative-a para evitar duplicidade.
4. Abra [Instagram Web](https://www.instagram.com/) na própria conta e recarregue.
5. Clique na ilha flutuante **Zentra-Flow**, no canto inferior direito, ou no comando do menu da extensão.

As URLs de instalação e atualização apontam para a `main`. Não é necessário instalar Node.js, npm, banco de dados ou servidor.

### Utilização

| Ferramenta | Procedimento |
| :--- | :--- |
| Exportação | Abra Sincronizar seguidores, confirme e confira a quantidade de seguidores salvos localmente com o perfil. |
| Não seguidores | Abra Não seguidores e importe o `following.json` da exportação oficial. Revise o resultado; o módulo não altera relacionamentos. |
| Posts | Use a lista local sem importar arquivos, selecione até 20 perfis pertinentes, prepare os rascunhos, copie e publique manualmente. Clique em Já publiquei para registrar e carregar o próximo rascunho. Recolha o painel sem perder o progresso. |
| Stories | Use a lista local ou importe arquivos JSON, revise e copie as menções pertinentes. No editor do Story, selecione os perfis sugeridos para ativar as menções. |

## 04 / DESIGN SYSTEM

<table>
<tr><td width="24%" align="center"><img src="https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/main/assets/logo.svg" width="132" alt="Marca Zentra-Flow"></td><td><b>ZENTRA-FLOW</b><br>Material UX · Liquid Glass · Dynamic Island<br><br>Monograma vetorial Flow, superfícies em azul noturno, gradiente violeta/azul/menta e interface responsiva com ícones SVG próprios.</td></tr>
</table>

| Token | Cor |
| :--- | :--- |
| Background | ![0C111C](https://img.shields.io/badge/%230C111C-0C111C?style=flat-square) |
| Surface | ![141C2B](https://img.shields.io/badge/%23141C2B-141C2B?style=flat-square) |
| Panel | ![1B2639](https://img.shields.io/badge/%231B2639-1B2639?style=flat-square) |
| Text | ![F0F4FC](https://img.shields.io/badge/%23F0F4FC-F0F4FC?style=flat-square) |
| Muted | ![A9B7CC](https://img.shields.io/badge/%23A9B7CC-A9B7CC?style=flat-square) |
| Accent | ![A3B8FF](https://img.shields.io/badge/%23A3B8FF-A3B8FF?style=flat-square) |
| Flow mint | ![64DFC8](https://img.shields.io/badge/%2364DFC8-64DFC8?style=flat-square) |
| Electric blue | ![4D7BFE](https://img.shields.io/badge/%234D7BFE-4D7BFE?style=flat-square) |
| Violet | ![8B5CF6](https://img.shields.io/badge/%238B5CF6-8B5CF6?style=flat-square) |

- **Material UX:** cards, hierarquia, estados de interação e foco de teclado.
- **Liquid Glass:** superfícies translúcidas, blur e bordas suaves.
- **Dynamic Island:** lançador compacto com estado contextual durante operações.
- **Motion:** transições e suporte a `prefers-reduced-motion` em todos os painéis.
- **Assets:** [Logo SVG](https://github.com/Zentra-Projects/Zentra-Flow/blob/main/assets/logo.svg) · [Capa SVG](https://github.com/Zentra-Projects/Zentra-Flow/blob/main/assets/cover.svg).

## 05 / ARQUITETURA

```mermaid
flowchart TD
 A["Instagram Web"] --> B["Violentmonkey"]
 B --> C["Zentra-Flow / Shadow DOM"]
 C --> D["Dynamic Island / painel"]
 D --> E["Exportar seguidores"]
 D --> F["Verificar não seguidores"]
 D --> G["Menções / Comentários"]
 D --> H["Menções / Stories"]
 E --> I["API interna / leitura"]
 I --> J["Armazenamento privado do Violentmonkey"]
 F --> K["Comparar listas locais"]
 K --> N["Revisão individual"]
 J --> O["Carregar lista local"]
 O --> G
 O --> H
 G --> P["Copiar texto"]
 H --> P
```

| Camada | Tecnologia | Responsabilidade |
| :--- | :--- | :--- |
| Runtime | JavaScript ES2020+ | Lógica e tratamento de eventos |
| Interface | DOM / Shadow DOM | Componentes isolados da página |
| Design | CSS3 / SVG | Layout, ícones, blur e animações |
| Integração | Violentmonkey | Injeção e atualização do userscript |
| Dados | GM storage / JSON / File API | Persistência por conta e importação opcional |
| Rede | Fetch API | Consultas de leitura na própria sessão do Instagram |

### Referências técnicas

- [Metadados de userscripts — Violentmonkey](https://violentmonkey.github.io/api/metadata-block/)
- [APIs GM — Violentmonkey](https://violentmonkey.github.io/api/gm/)
- [Shadow DOM — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)
- [Redução de movimento — MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion)

## 06 / MAPA DO REPOSITÓRIO

Estrutura da versão principal:

```text
Zentra-Flow/
├── assets/
│   ├── cover.svg
│   └── logo.svg
├── instagram-toolkit.user.js
├── exportar-seguidores.js
├── mencionar-post.js
├── mencionar-story.js
├── unfollow-nao-seguidores.js
└── README.md
```

Os quatro scripts originais continuam acessíveis na `main` para revisão. Para o uso habitual, prefira o [userscript integrado](https://github.com/Zentra-Projects/Zentra-Flow/blob/main/instagram-toolkit.user.js).

## 07 / CONFIGURAÇÃO E DADOS

| Parâmetro da edição beta | Valor |
| :--- | :--- |
| Comparação de seguidos | Somente leitura; arquivo following.json |
| Rascunhos de comentários | Até 10 menções por rascunho; 20 perfis selecionados por preparação |
| Seleção local em Stories | Até 20 |
| Arquivos aceitos nas menções | `followers.json`, `followers_1.json`, `followers_2.json` e equivalentes numerados |

Os números acima são limites do código, não garantias ou limites oficiais do Instagram. A importação remove duplicatas. Stories embaralha a ordem de exibição, mas a seleção é explícita. Utilize somente menções pertinentes.

O script avulso legado de unfollow não integra a edição atual e não foi homologado. A exportação oficial da Central de Contas pode ser usada em substituição à exportação por API interna.

### Lista local de seguidores

Clique em **Sincronizar seguidores** para atualizar a lista local. Abra **Comentários** ou **Stories** para carregar os dados já salvos. Use **Limpar dados** para apagar a lista da conta atual. Os registros ficam no armazenamento do gerenciador de userscripts, persistem após recarregar a página e podem ser removidos ao desinstalar o script ou limpar os dados da extensão. Não são gravados em cookies HTTP, que têm capacidade limitada e acompanham requisições. O JSON manual permanece opcional. A lista é um retrato do momento da exportação; atualize quando necessário. O progresso dos rascunhos continua apenas em memória. Os scripts avulsos originais ainda usam arquivos JSON.

## 08 / SEGURANÇA E PRIVACIDADE

| Controle | Situação |
| :--- | :--- |
| Escopo | `https://www.instagram.com/*` |
| Execução de ferramentas | Solicitação explícita do usuário |
| Permissão do gerenciador | `GM_info`, `GM_registerMenuCommand`, `GM_getValue`, `GM_setValue`, `GM_deleteValue` |
| Bibliotecas externas em runtime | Nenhuma |
| Telemetria própria | Não implementada |
| Credenciais | Não enviadas a terceiros pelo script |
| Falhas da API | Interrupção quando erros ou restrições são detectados |
| Auditoria | Registro de atividade em memória no painel |

> [!WARNING]
> A função de exportação depende de endpoints internos e da sessão do Instagram. A comparação utiliza arquivos locais. Podem falhar, omitir registros ou sofrer restrições. Não há garantia contra bloqueios de conta. A injeção usa `@inject-into auto` para que o Violentmonkey escolha o contexto conforme a compatibilidade do navegador; teste real pendente. Revise o código, respeite os termos da plataforma, use somente a própria conta e não compartilhe arquivos contendo dados de seguidores.

## 09 / VALIDAÇÃO E PUBLICAÇÃO

| Verificação | Estado |
| :--- | :--- |
| Sintaxe do userscript | Validada sem execução |
| Logo e capa SVG | Publicadas na main |
| Instalação real via Violentmonkey | Pendente |
| Exportação, comparação e confirmação reais | Pendentes |
| Seleção e cópia em navegador | Pendentes |
| Publicação do userscript na main | Concluída |

Para desenvolvimento local: `node --check instagram-toolkit.user.js` na branch beta. A checagem sintática não substitui testes de interface ou integração.

## 10 / CHANGELOG

### v0.3.0 — 02/12/2026

- Identidade Zentra Flow Studio, monograma próprio e capa vetorial renovados.
- Design system compartilhado, tokens semânticos e ícones vetoriais por função.
- Central de controle, launcher com versão, cards responsivos e suporte à redução de movimento em todos os painéis.
- JavaScript nativo, CSS e Shadow DOM; `@inject-into auto`, permissão explícita GM_info, sem dependências adicionais.
- Nome técnico, namespace, armazenamento por conta e URL de atualização preservados.
- Nenhuma alteração no escopo de ações manuais. Sintaxe validada; homologação visual e integração real pendentes.

### v0.2.9 — 02/12/2026

- Menu Administração: diagnóstico de versão, metadados, sessão, permissões de armazenamento, lista local, data da última exportação e atividade.
- Atualização e limpeza dos dados locais; atalhos para as ferramentas existentes e cópia do diagnóstico sem tokens ou nomes de seguidores.
- Versão visível na ilha e no painel; aviso no console se outro painel já estiver ativo.
- O diagnóstico não enumera scripts instalados; a conferência de duplicatas deve ser feita no gerenciador.
- Sintaxe e diagnóstico simulado aprovados; teste real no Instagram pendente. Não adiciona ações em massa.

### v0.2.8 — 02/12/2026

- Inserção revisada de rascunhos compatível com caixas textarea e editores contenteditable identificados como comentários.
- Reconhecimento da caixa por clique, foco ou campo já ativo. Protege texto existente e rejeita campos não reconhecidos.
- Testes simulados de inserção e proteção aprovados. A publicação e confirmação permanecem manuais; teste real no Instagram pendente.

### v0.2.7 — 02/12/2026

- Comentários abre diretamente a lista persistente da conta atual, sem seletor de arquivos nem botão de carregamento manual.
- Se não houver dados salvos, Exportar seguidores no próprio painel grava a lista local, sem download de JSON.
- Leitura de cookies da sessão uniformizada; falhas de sessão, permissões e exportação exibidas no painel.
- Seleção de perfis pertinentes, inserção revisada e publicação manual permanecem inalteradas.
- Teste real no Instagram pendente.

### v0.2.6 — 02/12/2026

- Follow · Revisão: identifica possíveis perfis com links visíveis; permite abrir cada perfil individualmente. Não segue contas automaticamente.
- Comentários: selecione os perfis pertinentes, prepare os rascunhos, clique na caixa de comentário vazia e pressione Inserir no comentário. A publicação continua manual; Já publiquei apresenta o próximo rascunho.
- Inserção preserva texto existente e mantém cópia manual como alternativa para editores incompatíveis.
- Sintaxe validada; teste real no Instagram pendente.

### v0.2.5 — 02/12/2026

- Userscript e assets publicados na main, com URLs canônicas de atualização.
- Painel principal informa a quantidade e data da lista local e exibe erros de sessão ou permissões.
- Comparação de não seguidores em modo de revisão local; nenhuma alteração de relacionamento pelo userscript.
- Comentários e Stories mantêm seleção explícita e publicação manual.
- Teste real no Instagram ainda pendente.

### v0.2.3 · BETA — 02/12/2026

- Exportação salva a lista no armazenamento privado do Violentmonkey, sem download obrigatório de JSON.
- Comentários e Stories carregam a lista local da conta atual; a importação de JSON permanece opcional.
- Atualização manual da lista, data de gravação, contagem e botão Limpar dados.
- Dados separados por ID de conta; não armazena senhas, tokens ou cookies de sessão. O ID da conta é lido do cookie existente apenas para separar os registros.
- Seleção explícita de perfis nos dois módulos; publicação manual permanece inalterada.
- Testes simulados de armazenamento e sintaxe aprovados; integração real pendente. Aceite as novas permissões ao atualizar.

### v0.2.2 · BETA — 02/12/2026

- Painel de comentários recolhível e não modal.
- Rascunhos locais de até 10 menções, com seleção explícita de até 20 perfis pertinentes por preparação.
- Próximo rascunho exibido após confirmação manual em Já publiquei.
- Nenhum preenchimento, clique ou envio automático na página do Instagram. O progresso não persiste após recarregar ou fechar o painel.

### v0.2.1 · BETA — 02/12/2026

- Módulo de posts redirecionado para comentários, com seleção explícita e pesquisa de perfis.
- Indicadores de importados, registrados manualmente e não registrados; remove os perfis registrados da lista disponível durante a sessão do painel.
- Publicação manual, sem envio automático, sem tentativa de contornar limites da plataforma.
- O progresso não é confirmação do Instagram e é reiniciado ao fechar o painel ou importar novos arquivos.

### v0.2.0 · BETA — 02/12/2026

- Rebranding para Zentra-Flow, logo e capa vetoriais.
- Painel Material UX, Liquid Glass, ícones SVG e Dynamic Island.
- Cards responsivos, feedback de atividade e transições.
- Links de instalação e atualização da branch experimental.

### v0.1.0 · BETA

- Consolidação dos quatro scripts originais em um userscript.
- Painel flutuante, menu da extensão e execução manual.
- Limite de unfollow da edição integrada ajustado para 10.
- Validação sintática sem sessão real.

---

<div align="center">

<img src="https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/main/assets/logo.svg" width="64" alt="Zentra-Flow">

**ZENTRA PROJECTS**  
*Engenharia de software · Interfaces · Ferramentas digitais*

[![Website](https://img.shields.io/badge/WEBSITE-JAROD.COM.BR-161B26?style=for-the-badge&logo=googlechrome&logoColor=white)](https://jarod.com.br)
[![GitHub](https://img.shields.io/badge/GITHUB-ZENTRA%20PROJECTS-161B26?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Zentra-Projects)
[![PGP](https://img.shields.io/badge/OPENPGP-CHAVE%20PÚBLICA-312E81?style=for-the-badge&logo=gnuprivacyguard&logoColor=white)](https://github.com/jarodofc.gpg)

A chave pública identifica o perfil; este link não equivale a uma assinatura criptográfica do README.

Projeto independente, sem afiliação com Instagram ou Meta.

[Reportar problema](https://github.com/Zentra-Projects/Zentra-Flow/issues) · [Homologação](https://github.com/Zentra-Projects/Zentra-Flow/pull/1)

</div>
