function Cart({
  cart,
  totalPrice,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  removingIndex,
  addingIndex
}) {
  if (cart.length === 0)
    return (
      <h2 style={{
        color: "#b388ff",
        fontWeight: 700,
        fontSize: "1.3rem",
        textShadow: "0 0 12px #7c43ff",
        marginBottom: "24px"
      }}>🛒 ตะกร้า (0)</h2>
    );

  return (
    <>
      <h2 style={{
        color: "#b388ff",
        fontWeight: 700,
        fontSize: "1.3rem",
        textShadow: "0 0 12px #7c43ff",
        marginBottom: "24px"
      }}>
        🛒 ตะกร้า ({cart.length})
      </h2>

      <div
        style={{
          background: "linear-gradient(135deg, #1a002b 0%, #2a003f 100%)",
          padding: "28px 20px",
          borderRadius: "16px",
          marginBottom: "30px",
          boxShadow: "0 4px 32px #7c43ff55",
          color: "#e0e7ff"
        }}
      >
        {cart.map((item, index) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
              padding: "16px",
              borderRadius: "16px",
              background: "linear-gradient(90deg, #2a003f 0%, #1a002b 100%)",
              transition: "all 0.3s ease",
              boxShadow: "0 2px 16px #7c43ff33",
              opacity: removingIndex === index ? 0 : 1,
              transform:
                removingIndex === index
                  ? "translateX(-100%)"
                  : addingIndex === index
                  ? "translateX(30px)"
                  : "translateX(0)"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.04)";
              e.currentTarget.style.boxShadow = "0 4px 24px #1de9b6cc";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 2px 16px #7c43ff33";
            }}
          >
            {/* ซ้าย */}
            <div>
              <div style={{ fontWeight: "bold", fontSize: "1.05rem", color: "#b388ff", marginBottom: "2px" }}>
                {item.title}
              </div>
              <div style={{ color: "#e0e7ff", fontSize: "0.95rem" }}>
                ฿{item.price} x {item.quantity}
              </div>
            </div>

            {/* ขวา */}
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              
              <button
                onClick={() => decreaseQuantity(item.id)}
                style={circleBtn("#7c43ff", "#e0e7ff", false)}
              >
                −
              </button>

              <span style={{ minWidth: "20px", textAlign: "center", color: "#1de9b6", fontWeight: 700 }}>
                {item.quantity}
              </span>

              <button
                onClick={() => increaseQuantity(item.id)}
                style={circleBtn(
                  "linear-gradient(90deg,#1de9b6,#7c43ff)",
                  "#23272f",
                  true
                )}
              >
                +
              </button>

              <button
                onClick={() => removeFromCart(index)}
                style={circleBtn(
                  "linear-gradient(90deg,#ff4d6d,#7c43ff)",
                  "#fff",
                  true
                )}
              >
                ✕
              </button>
            </div>
          </div>
        ))}

        <hr style={{ borderColor: "#7c43ff", margin: "25px 0" }} />

        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            borderRadius: "16px",
            background: "linear-gradient(90deg,#2a003f,#1a002b)",
            boxShadow: "0 2px 16px #7c43ff33",
            textAlign: "center"
          }}
        >
          <div style={{ color: "#b388ff", letterSpacing: "2px", fontWeight: 700, fontSize: "1.1rem" }}>
            รวมราคาทั้งหมด
          </div>
          <div
            style={{
              fontSize: "2rem",
              color: "#1de9b6",
              fontWeight: "bold",
              textShadow: "0 0 15px #1de9b6"
            }}
          >
            ฿{totalPrice.toFixed(2)}
          </div>
        </div>
      </div>
    </>
  );
}

function circleBtn(bg, color, filled = false) {
  return {
    width: "40px",
    height: "40px",
    borderRadius: "16px",
    border: filled ? "none" : `2px solid ${bg}`,
    background: filled ? bg : "transparent",
    color: color,
    fontSize: "1.2rem",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: filled ? "0 2px 8px #1de9b655" : "none"
  };
}

export default Cart;