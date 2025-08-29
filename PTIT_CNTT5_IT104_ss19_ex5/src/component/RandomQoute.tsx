import { useState } from "react";

function RandomQuote() {
  const quotes = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
  ];
  const [quote, setQuote] = useState("");
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2 style={{ fontWeight: "bold", fontSize: "20px" }}>
        Câu nói truyền cảm hứng hôm nay:
      </h2>
      <p
        style={{
          fontSize: "18px",
          margin: "20px 0",
          color: "#333"
        }}
      >
        "{quote}"
      </p>
      <button
        onClick={getRandomQuote}
        style={{
          padding: "10px 25px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#007bff",
          color: "#fff",
          fontWeight: "bold"
        }}
      >
        Lấy câu nói mới
      </button>
    </div>
  );
}

export default RandomQuote;
