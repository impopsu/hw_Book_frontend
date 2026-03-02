
function Navbar({ cartCount }) {
  return (
    <nav
      style={{
        background: "linear-gradient(90deg, #1a002b 0%, #2a003f 100%)",
        padding: "24px 0 20px 0",
        boxShadow: "0 4px 32px #7c43ff55",
        width: "100%",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 24px",
        }}
      >
        <h1
          style={{
            color: "#b388ff",
            fontWeight: 800,
            fontSize: "2.2rem",
            letterSpacing: "2px",
            textShadow: "0 0 24px #7c43ff, 0 0 48px #1de9b6",
            margin: 0,
            fontFamily: "'Kanit', 'Segoe UI', sans-serif"
          }}
        >
          <span style={{ marginRight: "10px" }}>📚</span> Neon Book Store
        </h1>

        <div
          style={{
            fontSize: "1.15rem",
            color: "#1de9b6",
            background: "rgba(124,67,255,0.18)",
            borderRadius: "16px",
            padding: "10px 28px",
            boxShadow: "0 2px 16px #1de9b655",
            fontWeight: 700,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            transition: "background 0.2s, box-shadow 0.2s"
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "rgba(29,233,182,0.18)";
            e.currentTarget.style.boxShadow = "0 4px 24px #1de9b6cc";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "rgba(124,67,255,0.18)";
            e.currentTarget.style.boxShadow = "0 2px 16px #1de9b655";
          }}
        >
          <span style={{ fontSize: "1.3rem", marginRight: "8px" }}>🛒</span>
          ตะกร้า <span style={{ marginLeft: "6px", fontWeight: 700, color: "#1de9b6" }}>({cartCount})</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;