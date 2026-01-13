import React, { useState } from "react";
import GlobalStyle from "./styles/global";
import CardProduto from "./components/CardProduto";
import { FaShoppingCart } from "react-icons/fa"; // ícone de carrinho

export default function App() {
  const [carrinho, setCarrinho] = useState({
    notebook: false,
    pc: false,
    celular: false,
  });

  const produtos = [
    {
      id: "notebook",
      nome: "Notebook Gamer",
      preco: "4.999,00",
      imagem: "https://th.bing.com/th/id/R.6abd08b4280acff46fafbc652afbaeb3?rik=UmbSild8LxetZw&pid=ImgRaw&r=0",
    },
    {
      id: "pc",
      nome: "PC Gamer",
      preco: "6.499,00",
      imagem: "https://th.bing.com/th/id/R.b52ff3b5de6ebb8a3c1a3993a166f5cd?rik=yk8flu3kBql3UA&pid=ImgRaw&r=0",
    },
    {
      id: "celular",
      nome: "Celular Gamer",
      preco: "3.299,00",
      imagem: "https://media.gq.com.mx/photos/5d41f0a5be48f40008c3895a/master/w_2048%2cc_limit/Asus-ROG-Phone-II.jpg",
    },
  ];

  const toggleCarrinho = (id) => {
    setCarrinho((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalAdicionados = Object.values(carrinho).filter(Boolean).length;

  return (
    <>
      <GlobalStyle />

      {/* Cabeçalho com carrinho */}
      <header style={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "16px 32px",
        fontSize: "1.2rem",
        color: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 10
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "rgba(0,0,0,0.4)",
          padding: "8px 16px",
          borderRadius: "12px",
          boxShadow: "0 0 12px #00ffff"
        }}>
          <FaShoppingCart size={24} />
          <span>{totalAdicionados} / 3</span>
        </div>
      </header>

      {/* Grid de produtos */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "32px",
          padding: "48px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {produtos.map((produto) => (
          <CardProduto
            key={produto.id}
            nome={produto.nome}
            preco={produto.preco}
            imagem={produto.imagem}
            adicionado={carrinho[produto.id]}
            onAdicionar={() => toggleCarrinho(produto.id)}
          />
        ))}
      </div>
    </>
  );
}
