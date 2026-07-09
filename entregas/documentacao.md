# Locadora de Carros SAEP - Documentacao

## 1. Requisitos funcionais

- RF01: permitir autenticacao de usuario com login e senha.
- RF02: exibir mensagem de erro quando a autenticacao falhar.
- RF03: mostrar o nome do usuario logado na tela principal.
- RF04: permitir logout e retorno a tela de login.
- RF05: listar veiculos cadastrados.
- RF06: permitir busca de veiculos por termo.
- RF07: permitir cadastro de novo veiculo.
- RF08: permitir edicao de veiculo existente.
- RF09: permitir exclusao de veiculo.
- RF10: validar campos obrigatorios e dados invalidos.
- RF11: listar veiculos em ordem alfabetica na tela de disponibilidade.
- RF12: permitir entrada e saida de veiculos.
- RF13: registrar data e responsavel por cada movimentacao.
- RF14: emitir alerta quando o estoque disponivel ficar abaixo do minimo configurado.
- RF15: manter historico de movimentacoes.
- RF16: exibir infraestrutura e versoes utilizadas no sistema.

## 2. Casos de teste de software

| ID | Requisito | Pre-condicao | Passos | Resultado esperado |
|---|---|---|---|---|
| CT01 | RF01 | Usuario cadastrado | Informar email e senha validos | Acesso concedido e redirecionamento ao painel |
| CT02 | RF02 | Usuario cadastrado | Informar senha incorreta | Mensagem de autenticacao invalida |
| CT03 | RF07 | Usuario autenticado | Preencher formulario de novo veiculo e salvar | Veiculo incluido na listagem |
| CT04 | RF10 | Usuario autenticado | Enviar formulario com campos vazios | Alertas de validacao sao exibidos |
| CT05 | RF08 | Usuario autenticado | Editar um veiculo existente | Dados sao atualizados no banco |
| CT06 | RF09 | Usuario autenticado | Excluir um veiculo | Registro removido da listagem |
| CT07 | RF06 | Usuario autenticado | Buscar por um modelo existente | Tabela mostra apenas os registros compativeis |
| CT08 | RF12 | Usuario autenticado | Registrar movimentacao de entrada | Estoque aumenta conforme a quantidade informada |
| CT09 | RF14 | Usuario autenticado | Registrar saida que deixe o estoque abaixo do minimo | Sistema exibe alerta de estoque minimo |
| CT10 | RF15 | Usuario autenticado | Consultar a tela de disponibilidade | Historico recente e exibido |

### Ferramentas e ambiente

- Navegador: Google Chrome ou Microsoft Edge.
- Sistema operacional: Windows 11.
- Backend: Node.js + Express + TypeScript.
- Banco de dados: PostgreSQL.
- ORM: Prisma.

## 3. Requisitos de infraestrutura

- SGBD: PostgreSQL 14 ou superior.
- Linguagem de programacao: TypeScript no backend e JavaScript/React no frontend.
- Sistema operacional: Windows 11.
- Porta da API: 3333.
- Porta do frontend: 5173.

## 4. Observacoes de implantacao

- O sistema utiliza autenticao baseada em token simples para fins academicos.
- As senhas do seed estao em texto puro somente para simplificar a avaliacao.
- O banco principal eh `locadora_db`.
