
import React from "react";

function BookCard({ book, addToCart }) {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #1a002b 0%, #2a003f 100%)",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "0 4px 32px #7c43ff55",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "pointer",
        maxWidth: "320px",
        margin: "auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "'Kanit', 'Segoe UI', sans-serif"
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "scale(1.04)";
        e.currentTarget.style.boxShadow = "0 8px 48px #1de9b6cc";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 32px #7c43ff55";
      }}
    >
      <img
        src={book.image_url}
        alt={book.title}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
          borderRadius: "16px",
          marginBottom: "18px",
          boxShadow: "0 2px 16px #1de9b655"
        }}
      />

      <h3 style={{
        color: "#b388ff",
        fontSize: "1.3rem",
        fontWeight: 700,
        marginBottom: "8px",
        textAlign: "center",
        letterSpacing: "1px",
        textShadow: "0 0 12px #7c43ff",
      }}>{book.title}</h3>

      <p style={{
        color: "#e0e7ff",
        fontSize: "1rem",
        marginBottom: "4px",
        fontWeight: 400,
        textAlign: "center"
      }}>{book.author}</p>

      {book.description && (
        <p style={{
          color: "#7c43ff",
          fontSize: "0.95rem",
          marginBottom: "10px",
          textAlign: "center"
        }}>{book.description}</p>
      )}

      <p style={{
        fontWeight: "bold",
        fontSize: "1.15rem",
        color: "#1de9b6",
        marginBottom: "12px",
        textShadow: "0 0 8px #1de9b6"
      }}>
        ฿{book.price}
      </p>

      <button
        style={{
          background: "linear-gradient(90deg, #1de9b6 0%, #7c43ff 100%)",
          color: "#23272f",
          border: "none",
          padding: "12px 28px",
          borderRadius: "16px",
          cursor: "pointer",
          fontWeight: 700,
          fontSize: "1rem",
          boxShadow: "0 2px 16px #1de9b655",
          transition: "background 0.2s, box-shadow 0.2s",
          marginTop: "8px"
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = "linear-gradient(90deg, #7c43ff 0%, #1de9b6 100%)";
          e.currentTarget.style.boxShadow = "0 4px 24px #1de9b6cc";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = "linear-gradient(90deg, #1de9b6 0%, #7c43ff 100%)";
          e.currentTarget.style.boxShadow = "0 2px 16px #1de9b655";
        }}
        onClick={() => addToCart(book)}
      >
        เพิ่มลงตะกร้า
      </button>
    </div>
  );
}

export default BookCard;