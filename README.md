# Ghost Emocional Translator

Um app web que funciona como um **tradutor de sentimentos por mensagem**: a pessoa cola trechos de WhatsApp, e-mail ou qualquer conversa virtual, e o app devolve uma leitura racional do sentimento mais provável naquela situação.

A proposta é ajudar empresas, times e pessoas a reduzirem ruídos de comunicação antes que uma mensagem ambígua vire briga interna.

## O que a versão atual faz

- Analisa mensagens diretamente no navegador, sem backend.
- Classifica o tom provável entre frustração, urgência/ansiedade, defensividade, tristeza/desmotivação, satisfação/abertura ou neutralidade.
- Explica os sinais encontrados na mensagem.
- Estima um nível de confiança e risco de atrito.
- Sugere uma resposta mais empática e objetiva.
- Reforça boas práticas de privacidade, como remover dados sensíveis antes da análise.

## Como rodar localmente

Como o projeto é estático, basta abrir o arquivo `index.html` no navegador.

Opcionalmente, rode um servidor local:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Próximos passos sugeridos

1. Conectar a análise a um modelo de IA com política clara de consentimento e retenção de dados.
2. Adicionar upload/colagem estruturada de conversas longas.
3. Criar relatórios agregados para empresas sem expor mensagens individuais.
4. Implementar autenticação, histórico privado e anonimização automática de dados pessoais.
5. Validar o produto com profissionais de RH, jurídico e segurança psicológica.

## Aviso importante

O app oferece uma leitura assistiva de comunicação. Ele **não é diagnóstico psicológico**, não deve ser usado para vigiar funcionários e não substitui conversas humanas responsáveis.
