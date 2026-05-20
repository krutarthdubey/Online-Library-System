import { useParams, Link } from "react-router-dom"
import { useSelector } from "react-redux"
import { useState } from "react"

function BrowseBooks() {

  const { category } = useParams()

  const books = useSelector((state) => state.books.books)

  const [search, setSearch] = useState("")

  // Filter books by category
  const filteredBooks = books.filter((book) => {

    const matchesCategory =
    category.toLowerCase() === "all" ||
    book.category.toLowerCase() === category.toLowerCase()

    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="container">

      <h1>{category} Books</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by title or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      <div className="book-list">

        {filteredBooks.length > 0 ? (

          filteredBooks.map((book) => (

            <div className="book-card" key={book.id}>

              <h3>{book.title}</h3>

              <p>Author: {book.author}</p>

              <p>Rating: {book.rating}</p>

              <Link to={`/book/${book.id}`}>
                View Details
              </Link>

            </div>

          ))

        ) : (

          <p>No books found.</p>

        )}

      </div>

    </div>
  )
}

export default BrowseBooks