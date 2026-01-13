import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  :root {
    --verde: #198754;
    --verde-hover: #157347;
    --cinza: #6c757d;
    --cinza-hover: #5a6268;
    --borda: #ddd;
    --texto: #fff;
    --texto-sec: #ccc;
  }

  * {
    box-sizing: border-box;
  }

  html, body, #root {
    height: 100%;
  }

  body {
    margin: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #1a0033, #0f2027, #203a43, #2c5364);
    background-attachment: fixed;
    background-size: cover;
    background-position: center;
    color: var(--texto);
  }

  button {
    font-family: inherit;
  }
`;

export default GlobalStyle;
