# Liber Animae

Caderno espiritual: o livro da alma. Para escrever anotações, Lectio Divina e oração pessoal, guardar as
intenções de oração e preparar o exame de consciência. Funciona no celular como aplicativo e abre sem internet
depois da primeira visita.

Endereço: https://gd-root.github.io/liber-animae/

## O que tem

- Anotações, Lectio Divina e oração pessoal, com texto formatado, fotos, vídeos e áudios
- Passagens da Bíblia católica completa (73 livros, tradução do Pe. Matos Soares, em domínio público, em grafia brasileira),
  guardadas em selos como Sl, Lc, Jo
- Um propósito em cada oração e um post-it que fica na tela (no computador, com Chrome ou Edge, ele flutua por cima das outras janelas)
- Intenções de oração e graças alcançadas
- Exame de consciência: o que a Igreja ensina, perguntas pelos Dez Mandamentos, frases de santos e ato de contrição.
  Depois da confissão, o exame é cifrado com um PIN (AES-GCM, chave derivada do PIN com PBKDF2)
- Tempo litúrgico do dia, temas católicos, cores, fundo com foto e três layouts de lista
- Backup em arquivo .json

## Onde ficam os dados

Tudo fica **só no aparelho** de quem usa (localStorage e IndexedDB do navegador). Não há servidor nem cadastro.
Por isso o app lembra a pessoa de fazer backup.

## Como está organizado

```
index.html              o app inteiro (estrutura, estilo e código)
biblia-catolica.json    a Bíblia, 73 livros
sw.js                   guarda o app para abrir sem internet (mude VERSAO ao trocar a Bíblia ou os ícones)
manifest.webmanifest    nome, cores e ícones para instalar
icone-*.png             ícones
```

O mesmo `index.html` também roda como artifact no Claude: lá ele usa o armazenamento da conta; aqui, o do aparelho.

## Publicação

A cada envio para a branch `main`, o fluxo `.github/workflows/publicar.yml` confere os arquivos e publica no
GitHub Pages. Antes da primeira vez: Settings > Pages > Source: "GitHub Actions".

## Direitos

© 2026 GD-root. Todos os direitos reservados. Veja o arquivo [LICENSE](LICENSE): o código está visível, mas não é livre para copiar, republicar ou usar comercialmente.
