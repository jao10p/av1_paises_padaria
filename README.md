# AV1 DWB - Catálogo de Países

Projeto acadêmico que consome a API pública `https://restcountries.com/` para exibir um catálogo de países com listagem e detalhes individuais.

## Tecnologias utilizadas

- HTML5
- CSS3
- Bootstrap 5 via CDN
- JavaScript puro (Vanilla JS)
- Fetch API
- Async/Await

## Estrutura do projeto

```
av1-dwb-nome-sobrenome-2bimestre/
│
├── index.html
├── detalhes.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   └── detalhes.js
│
└── README.md
```

## Como executar

1. Abra a pasta do projeto no navegador.
2. Abra `index.html` diretamente ou sirva a pasta com um servidor local simples.
3. A página inicial carrega os países da API e exibe cards responsivos.
4. Use a barra de busca para filtrar países em tempo real.
5. Clique em `Ver detalhes` para abrir a página `detalhes.html` com informações completas do país.

## Funcionalidades

- Busca de todos os países com `fetch` e `async/await`
- Cards responsivos com Bootstrap 5
- Loading spinner durante o carregamento
- Tratamento de erro para falhas na API
- Barra de busca para filtrar países por nome (em português ou inglês)
- Navegação para página de detalhes usando `URLSearchParams`
- Detalhes do país com bandeira, capital, região, sub-região, idiomas, moedas, área e continente
- Nomes dos países exibidos em português quando disponíveis

## API utilizada

O projeto consome a API `https://restcountries.com/` para obter dados de países.

- Página inicial: `https://restcountries.com/v3.1/all?fields=name,translations,flags,capital,region,population,cca3`
- Página de detalhes: `https://restcountries.com/v3.1/alpha/{codigo-cca3}?fields=name,translations,flags,capital,region,subregion,population,area,languages,currencies,continents`
- Navegação por código: `detalhes.html?code={CCA3}`

## Observações

- Não foram utilizadas bibliotecas de frontend como React, Vue, Angular ou jQuery.
- Todo o código JavaScript está separado em arquivos distintos.
- O design segue uma aparência profissional e sóbria, adequada para avaliação acadêmica.

## Prints ilustrativos

- `screenshot-lista.png` - Lista de países com busca
- `screenshot-detalhes.png` - Página de detalhes

*(Utilize placeholders de imagem conforme solicitado pela avaliação.)*
