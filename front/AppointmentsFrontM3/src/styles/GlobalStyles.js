import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`

  body {
    margin: 0;
    padding: 0;
    background-color: ${(props) => props.theme.colors.background};
    color: ${(props) => props.theme.colors.text};
    font-family: ${(props) => props.theme.fonts.main};
    -webkit-font-smoothing: antialiased;
  }

  a {
    color: inherit; 
    text-decoration: none;
    transition: color 150ms ease, border-color 150ms ease;
    border-bottom: 2px solid transparent; /* El borde está ahí, pero invisible */
    padding-bottom: 2px;

    &:hover {
      color: white; /* O el color que prefieras al pasar el mouse */
      border-bottom-color: ${(props) => props.theme.colors.primary};
    }
  }
`;
