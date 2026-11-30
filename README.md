<div align="center">

<img src="assets/icons/database.svg" width="64" alt="">

# SIGPesq

Sistema de Gerenciamento de Projetos de Pesquisa Universitários

Trabalho da disciplina de **Banco de Dados**, da análise de requisitos à modelagem e implementação de um banco relacional integrado a uma aplicação web.
[**Acessar o SIGPesq**](https://mostly-itself-cooperation-suggesting.trycloudflare.com/)

[Sobre](#sobre) · [Escopo](#escopo) · [Tecnologias](#tecnologias) · [Banco de dados](#banco-de-dados) · [Como testar](#como-testar) · [Organização](#organizacao)

</div>

---

<a id="sobre"></a>

## <img src="assets/icons/info-circle.svg" width="22" alt=""> Sobre o projeto

O SIGPesq propõe centralizar informações de pesquisas universitárias que hoje ficam distribuídas em planilhas. O sistema reúne projetos, participantes, financiamentos e produções científicas, permitindo acompanhar prazos, vínculos e resultados com integridade e rastreabilidade.

O desenvolvimento parte do estudo de caso da disciplina e conecta os requisitos do sistema aos modelos conceitual, lógico e físico do banco de dados.

<a id="escopo"></a>

## <img src="assets/icons/target-arrow.svg" width="22" alt=""> Escopo

| Área | O que o sistema deve gerenciar |
| :-- | :-- |
| **Projetos** | Identificação, descrição, período, situação e docente coordenador. |
| **Participantes** | Docentes, discentes e técnicos, com suas funções e períodos de participação em cada projeto. |
| **Financiamentos** | Agências, tipos de fomento, valores, vigências e projetos apoiados. |
| **Produções científicas** | Artigos, capítulos, softwares e relatórios, com autores e vínculo ao projeto. |

As consultas devem permitir acompanhar projetos por coordenador, participantes e produções de cada projeto, além dos financiamentos por agência.

<a id="tecnologias"></a>

## <img src="assets/icons/code.svg" width="22" alt=""> Tecnologias

| Tecnologia | Papel no projeto | Por que usar |
| :-- | :-- | :-- |
| **React** | Interface web | Reutilizar componentes de formulários, tabelas e navegação. |
| **JavaScript** | Linguagem do frontend e do backend | Manter uma linguagem comum nas duas partes da aplicação. |
| **Node.js + Express** | API | Organizar rotas, validar dados e conectar a interface ao banco. |
| **MySQL** | Banco de dados relacional | Implementar o modelo exigido no case, com relacionamentos, restrições de integridade e consultas SQL. |

```text
Interface React → API Node.js + Express → Banco MySQL
```

O acesso ao banco fica concentrado na API. As telas consomem seus serviços, mantendo a apresentação separada das regras e da persistência dos dados.

<a id="banco-de-dados"></a>

## <img src="assets/icons/schema.svg" width="22" alt=""> Banco de dados

O trabalho contempla:

- Levantamento de requisitos, regras de negócio, casos de uso e modelo de classes.
- Modelagem conceitual em **Peter Chen**, com entidades, atributos e cardinalidades.
- Modelagem lógica em **Crow's Foot**, com tabelas, chaves e relacionamentos.
- Implementação física no **MySQL**, com scripts de criação e carga inicial.
- Consultas SQL sobre coordenadores, participação em múltiplos projetos, produções por ano e financiamento por agência.

Os relacionamentos devem representar participantes em vários projetos, financiamentos compartilhados e produções com múltiplos autores, preservando a consistência dos registros.

<a id="organizacao"></a>

## <img src="assets/icons/folder.svg" width="22" alt=""> Organização e andamento

| Material | Local |
| :-- | :-- |
| Enunciado do trabalho | [Case_SIGPesq.pdf](docs/fontes/Case_SIGPesq.pdf) |
| Instalação da API e do MySQL | [Guia do backend](backend/README.md) |
| Modo conectado, demonstração e testes | [Guia do frontend](frontend/README.md) |

O modo conectado reúne sessão, painel, projetos e equipes, participantes, agências, financiamentos, produções, consultas e auditoria. A demonstração em memória é uma opção separada.

<a id="como-testar"></a>

## Como instalar e testar

O tutorial usa apenas os arquivos deste repositório e funciona em Windows, Linux e macOS com **Git**, **Node.js 22.12 ou superior**, **npm** e **MySQL Community Server 8.4** instalado e em execução. O cliente `mysql` precisa estar acessível pelo terminal. No Windows, se ele não estiver no `PATH`, chame o `mysql.exe` pelo caminho completo com `& "CAMINHO_DO_MYSQL.EXE"`.

### 1. Baixar o projeto e instalar as dependências

```sh
git clone https://github.com/eduardocicutti/sigpesq.git
cd sigpesq
npm --prefix backend ci
npm --prefix frontend ci --include=dev
```

Execute os comandos a partir da pasta clonada. No PowerShell, se a execução de `npm.ps1` estiver bloqueada, use `npm.cmd` no lugar de `npm` em todo o tutorial.

### 2. Criar o banco e aplicar as migrações

Em uma instalação nova, execute cada comando abaixo e só avance se o anterior concluir sem erro. `root` é a conta administrativa do MySQL neste exemplo. Substitua-a se a sua instalação usar outro usuário. A porta padrão é `3306`.

```sh
mysql -h 127.0.0.1 -P 3306 -u root -p --default-character-set=utf8mb4 -e "source sigpesq_criacao_carga.sql"
mysql -h 127.0.0.1 -P 3306 -u root -p --default-character-set=utf8mb4 sigpesq -e "source backend/migrations/001_projetos.sql"
mysql -h 127.0.0.1 -P 3306 -u root -p --default-character-set=utf8mb4 sigpesq -e "source backend/migrations/002_sessao.sql"
```

O primeiro script cria a base e carrega os dados de exemplo. A migração 001 prepara os códigos públicos dos projetos e a 002 adiciona as sessões. **Se a base `sigpesq` já existir**, preserve os dados e confira quais migrações foram aplicadas antes de executar as que faltam. Esses arquivos são aplicados uma vez por base.

### 3. Configurar a conexão da API

Faça uma cópia de `backend/.env.example` chamada `backend/.env`.

| Terminal | Comando |
| :-- | :-- |
| PowerShell | `Copy-Item backend/.env.example backend/.env` |
| Bash ou Zsh | `cp backend/.env.example backend/.env` |

Edite a cópia e informe em `DB_USER` e `DB_PASSWORD` as credenciais da conta MySQL que a API usará. Se essa conta ainda não existir, conecte como administrador do MySQL com `mysql -h 127.0.0.1 -P 3306 -u root -p` e execute no prompt `mysql>`:

```sql
CREATE USER 'sigpesq_app'@'127.0.0.1' IDENTIFIED BY 'SUBSTITUA_POR_UMA_SENHA_LOCAL';
GRANT SELECT, INSERT, UPDATE, DELETE ON sigpesq.* TO 'sigpesq_app'@'127.0.0.1';
GRANT EXECUTE ON PROCEDURE sigpesq.sp_cadastrar_projeto TO 'sigpesq_app'@'127.0.0.1';
EXIT;
```

Esses privilégios são suficientes para o ambiente local de teste e ficam restritos ao esquema do projeto. Preencha `DB_PASSWORD` com a senha escolhida acima.

```dotenv
PORT=3001
FRONTEND_ORIGIN=http://localhost:5173
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=sigpesq_app
DB_PASSWORD=
DB_NAME=sigpesq
```

Mantenha o `.env` fora do Git. Use as portas acima para o tutorial: o Vite encaminha chamadas de `/api` ao Express em `127.0.0.1:3001`.

### 4. Criar um administrador e iniciar a aplicação

Na primeira execução de uma base nova, crie a conta de acesso ao SIGPesq. O comando pede a senha interativamente.

```sh
npm --prefix backend run admin -- admin
```

Abra dois terminais na raiz do repositório e deixe ambos em execução.

```sh
# Terminal 1: API Express
npm --prefix backend start
```

```sh
# Terminal 2: interface React
npm --prefix frontend run dev -- --port 5173 --strictPort
```

Abra [http://localhost:5173](http://localhost:5173) e entre com o login `admin` e a senha criada no passo anterior.

### 5. Verificar se os três componentes estão conectados

1. Entre e confira se o painel e a lista de projetos exibem os dados de exemplo.
2. Em **Projetos**, cadastre um projeto com código único e selecione um docente coordenador.
3. Recarregue a página, busque o código cadastrado e abra o detalhe. O projeto e o vínculo com o coordenador devem continuar disponíveis.
4. Consulte o registro do cadastro em **Auditoria** e encerre a sessão.

Para rodar verificações automatizadas, use `npm --prefix backend test`, `npm --prefix frontend run lint` e `npm --prefix frontend run build`. Para explorar a interface com dados simulados, use `npm --prefix frontend run dev:demo`.

| Erro | O que conferir |
| :-- | :-- |
| `ECONNREFUSED` ao iniciar a API | O serviço MySQL está ativo e a porta do `.env` corresponde à porta configurada no servidor. |
| `ER_ACCESS_DENIED_ERROR` | Usuário, senha e permissões da conta MySQL no `.env`. |
| Tabela `sessao` ou coluna `codigo_publico` ausente | A migração correspondente foi aplicada na mesma base indicada em `DB_NAME`. |
| Vite avisa que a porta 5173 está ocupada | Libere a porta antes de iniciar o frontend. A origem configurada na API usa essa porta. |

---

Ícones de [Tabler Icons](https://tabler.io/icons), sob [licença MIT](assets/icons/LICENSE).
