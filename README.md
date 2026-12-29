# Alisson Carenhatto — Portfólio

Portfólio bilíngue estático (HTML, CSS e JavaScript). Não necessita de framework, npm, banco de dados, chaves de API ou etapa de build.

## Estrutura

- `dist/index.html`: página em português.
- `dist/en.html`: página em inglês.
- `dist/motion.css`: tema e animações.
- `dist/style.css`: estilos adicionais/legados.
- `dist/app.js`: interações e projetos.
- `dist/profile.js`: dados do perfil.
- `dist/assets/`: logos, retratos e currículos em PDF.
- `dist/fonts/`: fontes locais e respectivas licenças.
- `Dockerfile`: servidor Nginx para publicação.
- `compose.yaml`: execução com Docker Compose.

## Desenvolvimento local

Na raiz do projeto, execute:

```bash
python3 -m http.server 8080 --directory dist
```

Abra http://localhost:8080/ (português) ou http://localhost:8080/en.html (inglês). Edite os arquivos em dist/ diretamente.

## Versionar no GitHub ou GitLab

Crie um repositório vazio no provedor escolhido. Na raiz do projeto:

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin <URL_DO_SEU_REPOSITORIO>
git push -u origin main
```

Substitua o endereço pelo clone URL do repositório. Se o repositório já existir com commits, clone-o primeiro e copie estes arquivos para a sua raiz antes de commitar.

**Privacidade:** o projeto inclui sua foto, telefone, e-mail, links e currículos. Antes de usar um repositório público, confira se deseja tornar todos esses dados e arquivos públicos. O site não depende da autenticação do ChatGPT quando hospedado na sua VPS.

## Deploy na VPS com Coolify

1. Envie o projeto ao GitHub ou GitLab e autorize o Coolify a acessar o repositório.
2. Crie uma aplicação a partir desse repositório, usando a branch main.
3. Selecione o modo de build por Dockerfile, na raiz do projeto (Dockerfile).
4. Configure a porta interna/exposta como 80.
5. Configure o domínio ou subdomínio, apontando o DNS ao IP da VPS conforme a configuração do seu proxy.
6. Faça o deploy e habilite HTTPS pelo proxy gerenciado do Coolify.

Não é necessário configurar variáveis de ambiente, instalar Node.js ou adicionar um banco de dados.

## Deploy alternativo com Docker Compose

Na VPS, clone o repositório e entre na pasta:

```bash
docker compose up -d --build
```

O site fica disponível na porta 8080 do servidor. Para utilizar outra porta:

```bash
PORT=8081 docker compose up -d --build
```

Configure o seu proxy reverso (Nginx, Traefik ou equivalente) para encaminhar ao serviço e fornecer HTTPS. Não exponha uma porta adicional da VPS se o site já estiver atrás de um proxy gerenciado pelo Coolify.

Para atualizar depois de um push:

```bash
git pull
docker compose up -d --build
```

Também é possível hospedar diretamente o conteúdo da pasta dist/ em qualquer servidor de sites estáticos.
