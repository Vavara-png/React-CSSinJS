import React from "react";
import styled from "styled-components";

// Container do card
const CardContainer = styled.div`
  border: 1px solid var(--borda);
  border-radius: 12px;
  padding: 16px;
  width: 100%;
  max-width: 320px;
  text-align: center;
  background: rgba(255, 255, 255, 0.05); /* transparente leve */
  box-shadow: 0 0 15px rgba(138, 43, 226, 0.7), 0 0 30px rgba(0, 191, 255, 0.5);
  backdrop-filter: blur(6px);

  @media (max-width: 480px) {
    max-width: 90%;
    padding: 12px;
  }
`;

// Imagem do produto
const ImagemProduto = styled.img`
  width: 100%;
  height: auto;
  border-radius: 8px;
  margin-bottom: 12px;
  object-fit: cover;
`;

// Nome do produto
const NomeProduto = styled.h2`
  font-size: 1.1rem;
  margin: 0 0 8px;
  color: var(--texto);
`;

// Preço
const PrecoProduto = styled.p`
  font-size: 1rem;
  font-weight: 700;
  margin: 0 0 16px;
  color: var(--texto-sec);
`;

// Botão com cor dinâmica
const BotaoCarrinho = styled.button`
  background-color: ${({ $adicionado }) =>
    $adicionado ? "#198754" : "#6c757d"};

  box-shadow: 0 0 10px ${({ $adicionado }) =>
    $adicionado ? "#00ff88" : "#00ffff"},
    0 0 20px ${({ $adicionado }) =>
    $adicionado ? "#00ff88" : "#00ffff"};

  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.25s ease, transform 0.05s ease, box-shadow 0.25s ease;

  &:hover {
    background-color: ${({ $adicionado }) =>
    $adicionado ? "#157347" : "#5a6268"};
    box-shadow: 0 0 15px ${({ $adicionado }) =>
    $adicionado ? "#00ff88" : "#00ffff"},
      0 0 30px ${({ $adicionado }) =>
    $adicionado ? "#00ff88" : "#00ffff"};
  }

  &:active {
    transform: scale(0.97);
  }
`;


export default function CardProduto({ nome, preco, imagem, adicionado, onAdicionar }) {
  return (
    <CardContainer>
      <ImagemProduto src={imagem} alt={nome} />
      <NomeProduto>{nome}</NomeProduto>
      <PrecoProduto>R$ {preco}</PrecoProduto>
      <BotaoCarrinho $adicionado={adicionado} onClick={onAdicionar}>
        {adicionado ? "Adicionado ✅" : "Adicionar ao carrinho"}
      </BotaoCarrinho>
    </CardContainer>
  );
}
