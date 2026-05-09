# Ghost Emocional Translator

Um app web que funciona como um **tradutor de sentimentos por mensagem**: a pessoa cola trechos de WhatsApp, e-mail ou qualquer conversa virtual, e o app devolve uma leitura racional do sentimento mais provável naquela situação.

A proposta é ajudar empresas, times e pessoas a reduzirem ruídos de comunicação antes que uma mensagem ambígua vire briga interna.

## O que a versão atual faz

- Exibe uma homepage com visual quente em preto, laranja e dourado, animações fluidas e uma ilustração de uma pessoa feliz.
- Mostra botões de acesso no canto superior direito: `Log in` e `Sign up`.
- Inclui uma página de login com email/username e senha.
- Inclui uma página de cadastro com nome, username, email, senha e escolha de login por Google, Apple ou sem login social.
- Após login ou cadastro, abre o painel do app para analisar mensagens diretamente no navegador, sem backend.
- Classifica o tom provável entre frustração, urgência/ansiedade, defensividade, tristeza/desmotivação, satisfação/abertura ou neutralidade.
- Explica os sinais encontrados na mensagem, estima confiança e risco de atrito, e sugere uma resposta mais empática.
- Reforça boas práticas de privacidade, como remover dados sensíveis antes da análise.

## Estrutura de páginas

- `index.html`: homepage pública.
- `login.html`: formulário de entrada.
- `signup.html`: formulário de cadastro.
- `app.html`: painel de tradução emocional.
- `happy-person.svg`: ilustração usada na homepage.
- `styles.css`: tema visual, responsividade e animações.
- `app.js`: motor simples de análise emocional.
- `ui.js`: microinterações dos botões da homepage.

## Como rodar localmente

Como o projeto é estático, basta abrir o arquivo `index.html` no navegador.

Opcionalmente, rode um servidor local:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Próximos passos sugeridos

1. Conectar autenticação real com backend seguro.
2. Conectar a análise a um modelo de IA com política clara de consentimento e retenção de dados.
3. Adicionar upload/colagem estruturada de conversas longas.
4. Criar relatórios agregados para empresas sem expor mensagens individuais.
5. Implementar histórico privado e anonimização automática de dados pessoais.
6. Validar o produto com profissionais de RH, jurídico e segurança psicológica.

## Aviso importante

O app oferece uma leitura assistiva de comunicação. Ele **não é diagnóstico psicológico**, não deve ser usado para vigiar funcionários e não substitui conversas humanas responsáveis.
