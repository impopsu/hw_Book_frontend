import { useEffect, useState } from "react";
import Cart from "./components/Cart";
import BookList from "./components/BookList";
import Navbar from "./components/Navbar";

function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [removingIndex, setRemovingIndex] = useState(null);
  const [addingIndex, setAddingIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

const addToCart = (product) => {
  setCart((prevCart) => {
    const existingIndex = prevCart.findIndex(
      (item) => item.id === product.id
    );

    // 🟢 ถ้ายังไม่มีใน cart → เพิ่มใหม่ + เล่น animation
    if (existingIndex === -1) {
      const newCart = [...prevCart, { ...product, quantity: 1 }];

      setTimeout(() => {
        setAddingIndex(newCart.length - 1);
      }, 0);

      setTimeout(() => {
        setAddingIndex(null);
      }, 300);

      return newCart;
    }

    // 🔵 ถ้ามีอยู่แล้ว → เพิ่ม quantity เฉย ๆ
    return prevCart.map((item, index) =>
      index === existingIndex
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  });
};

const increaseQuantity = (id) => {
  setCart((prevCart) =>
    prevCart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
};

const decreaseQuantity = (id) => {
  setCart((prevCart) =>
    prevCart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};


  const removeFromCart = (indexToRemove) => {
    setRemovingIndex(indexToRemove);
    setTimeout(() => {
      const updatedCart = cart.filter((_, index) => index !== indexToRemove);
      setCart(updatedCart);
      setRemovingIndex(null);
    }, 300);
  };

  // เพิ่มฟังก์ชันล้างตะกร้า
  const clearCart = () => {
    setCart([]);
  };

const totalPrice = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);

  // API fetch logic
  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:5001/books");
      if (!res.ok) throw new Error("Network error");
      const data = await res.json();
      // Defensive: check if data.books is array
      if (!data.books || !Array.isArray(data.books)) {
        setBooks([]);
        setError("ข้อมูลหนังสือผิดพลาด");
      } else {
        setBooks(data.books);
      }
    } catch (err) {
      setBooks([]);
      setError("เกิดข้อผิดพลาดในการโหลดข้อมูล");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Filter books safely
  const filteredBooks = Array.isArray(books)
    ? books.filter((book) =>
        typeof book.title === "string" &&
        book.title.toLowerCase().includes(search.toLowerCase())
      )
    : [];


  return (
    <>
      <Navbar cartCount={cart.length} />
      <div
        style={{
          minHeight: "100vh",
          width: "100vw",
          background: "linear-gradient(135deg, #1a002b 0%, #2a003f 100%)",
          color: "#e0e7ff",
          padding: "0",
          boxSizing: "border-box"
        }}
      >
        <div
          style={{
            width: "100vw",
            display: "grid",
            gridTemplateColumns: "340px 1fr",
            gap: "40px",
            padding: "40px 0 0 0",
            alignItems: "start",
            boxSizing: "border-box"
          }}
        >
          {/* Cart fixed left column */}
          <div style={{ position: "relative" }}>
            <Cart
              cart={cart}
              totalPrice={totalPrice}
              removeFromCart={removeFromCart}
              removingIndex={removingIndex}
              addingIndex={addingIndex}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
            />
            {/* ปุ่มล้างตะกร้า */}
            {cart.length > 0 && (
              <button
                style={{
                  width: "100%",
                  marginTop: "8px",
                  padding: "12px 0",
                  borderRadius: "16px",
                  background: "linear-gradient(90deg, #ff4d6d 0%, #7c43ff 100%)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "1rem",
                  border: "none",
                  boxShadow: "0 2px 16px #ff4d6d55",
                  cursor: "pointer",
                  transition: "background 0.2s, box-shadow 0.2s"
                }}
                onClick={clearCart}
              >
                ล้างตะกร้าทั้งหมด
              </button>
            )}
          </div>

          {/* Main section: search + books */}
          <div style={{ width: "100%" }}>
            <div
              style={{
                width: "100%",
                maxWidth: "900px",
                margin: "0 auto",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "32px",
                marginBottom: "32px",
                boxSizing: "border-box"
              }}
            >
              <h1
                style={{
                  fontWeight: 800,
                  fontSize: "2.8rem",
                  color: "#b388ff",
                  margin: 0,
                  letterSpacing: "2px",
                  fontFamily: "'Kanit', 'Segoe UI', sans-serif",
                  textShadow: "0 0 24px #7c43ff, 0 0 48px #1de9b6",
                  flex: "1 1 300px",
                  minWidth: "200px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }}
              >
                ค้นหาหนังสือที่คุณชอบ
              </h1>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  width: "100%",
                  maxWidth: "400px",
                  boxSizing: "border-box",
                  position: "relative"
                }}
              >
                <span style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#b388ff",
                  fontSize: "1.2rem"
                }}>🔍</span>
                <input
                  type="text"
                  placeholder="ค้นหาชื่อหนังสือ..."
                  style={{
                    background: "#1a002b",
                    border: "2px solid #b388ff",
                    borderRadius: "16px",
                    padding: "16px 20px 16px 38px",
                    color: "#e0e7ff",
                    outline: "none",
                    boxShadow: "0 0 24px #7c43ff33",
                    width: "100%",
                    maxWidth: "400px",
                    fontSize: "1.1rem",
                    fontWeight: 500,
                    transition: "box-shadow 0.2s, border 0.2s",
                    boxSizing: "border-box"
                  }}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  onFocus={e => {
                    e.target.style.boxShadow = "0 0 32px #1de9b6";
                    e.target.style.border = "2.5px solid #1de9b6";
                  }}
                  onBlur={e => {
                    e.target.style.boxShadow = "0 0 24px #7c43ff33";
                    e.target.style.border = "2px solid #b388ff";
                  }}
                />
              </div>
            </div>

            {/* Responsive: search below heading on small screens */}
            <style>{`
              @media (max-width: 700px) {
                .search-header-row {
                  flex-direction: column !important;
                  gap: 16px !important;
                  max-width: 100vw !important;
                  margin-bottom: 24px !important;
                }
                .search-header-row h1 {
                  font-size: 2rem !important;
                  text-align: center !important;
                  white-space: normal !important;
                  overflow: visible !important;
                }
                .search-header-row > div {
                  width: 100% !important;
                  max-width: 100vw !important;
                  justify-content: center !important;
                }
              }
            `}</style>
            {/* Loading/Error/Empty State */}
            {loading ? (
              <div style={{
                width: "100%",
                padding: "64px 0",
                textAlign: "center",
                color: "#b388ff",
                fontSize: "2rem",
                fontWeight: 700,
                textShadow: "0 0 24px #7c43ff, 0 0 48px #1de9b6",
                borderRadius: "24px",
                background: "linear-gradient(135deg, #1a002b 0%, #2a003f 100%)",
                boxShadow: "0 4px 32px #7c43ff55",
                margin: "32px 0"
              }}>
                กำลังโหลดข้อมูลหนังสือ...
              </div>
            ) : error ? (
              <div style={{
                width: "100%",
                padding: "64px 0",
                textAlign: "center",
                color: "#ff4d6d",
                fontSize: "2rem",
                fontWeight: 700,
                textShadow: "0 0 24px #7c43ff, 0 0 48px #1de9b6",
                borderRadius: "24px",
                background: "linear-gradient(135deg, #1a002b 0%, #2a003f 100%)",
                boxShadow: "0 4px 32px #7c43ff55",
                margin: "32px 0"
              }}>
                {error}
              </div>
            ) : filteredBooks.length === 0 ? (
              <div
                style={{
                  width: "100%",
                  padding: "64px 0",
                  textAlign: "center",
                  color: "#b388ff",
                  fontSize: "2rem",
                  fontWeight: 700,
                  textShadow: "0 0 24px #7c43ff, 0 0 48px #1de9b6",
                  borderRadius: "24px",
                  background: "linear-gradient(135deg, #1a002b 0%, #2a003f 100%)",
                  boxShadow: "0 4px 32px #7c43ff55",
                  margin: "32px 0"
                }}
              >
                ไม่พบหนังสือที่คุณค้นหา<br />
                <span style={{ fontSize: "1.2rem", color: "#1de9b6", textShadow: "0 0 12px #1de9b6" }}>
                  กรุณาลองค้นหาด้วยคำอื่น หรือดูรายการทั้งหมด
                </span>
              </div>
            ) : (
              <BookList
                books={filteredBooks}
                addToCart={addToCart}
                columns={window.innerWidth < 900 ? 2 : 4}
              />
            )}
          </div>
        </div>
        <div
          style={{
            marginTop: "64px",
            textAlign: "center",
            color: "#b388ff",
            fontSize: "16px",
            letterSpacing: "1px",
            paddingBottom: "32px",
            textShadow: "0 0 12px #7c43ff",
            width: "100vw"
          }}
        >
          © 2026 Neon Book Store
          <br />
          <button
            style={{
              marginTop: "16px",
              padding: "10px 32px",
              borderRadius: "16px",
              background: "linear-gradient(90deg, #1de9b6 0%, #7c43ff 100%)",
              color: "#23272f",
              fontWeight: 700,
              fontSize: "1rem",
              border: "none",
              boxShadow: "0 2px 16px #1de9b655",
              cursor: "pointer",
              transition: "background 0.2s, box-shadow 0.2s"
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            กลับไปด้านบน
          </button>
        </div>
      </div>
    </>
  );
}

export default App;