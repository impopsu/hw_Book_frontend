import BookCard from "./BookCard";

function BookList({ books, addToCart, columns = 4 }) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: "32px",
          justifyItems: "center",
          alignItems: "stretch",
        }}
      >
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default BookList;