import { Link } from "react-router-dom"
import { useSelector } from "react-redux"

function Home() {

  const books = useSelector((state) => state.books.books)

  return (
    <div className="container">

      <h1>Welcome to the Online Library</h1>

      <h2>Book Categories</h2>

      <div className="categories">

        <Link to="/books/Fiction">Fiction</Link>

        <Link to="/books/Non-Fiction">
          Non-Fiction
        </Link>

        <Link to="/books/Sci-Fi">Sci-Fi</Link>

      </div>

      <h2>Popular Books</h2>

      <div className="book-list">

        {books.slice(0, 3).map((book) => (
          <div className="book-card" key={book.id}>

            <h3>{book.title}</h3>

            <p>Author: {book.author}</p>

            <Link to={`/book/${book.id}`}>
              View Details
            </Link>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Home