import { useState } from "react"
import { useDispatch } from "react-redux"
import { addBook } from "../redux/bookSlice"
import { useNavigate } from "react-router-dom"

function AddBook() {

  const dispatch = useDispatch()

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    rating: ""
  })

  const [error, setError] = useState("")

  // Handle input changes
  function handleChange(e) {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Handle form submit
  function handleSubmit(e) {

    e.preventDefault()

    // Validation
    if (
      !formData.title ||
      !formData.author ||
      !formData.category ||
      !formData.description ||
      !formData.rating
    ) {
      setError("Please fill all fields")
      return
    }

    const newBook = {
      id: Date.now(),
      ...formData
    }

    dispatch(addBook(newBook))

    // Redirect to browse page
    navigate(`/books/${formData.category}`)
  }

  return (
    <div className="container">

      <h1>Add New Book</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="book-form">

        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={formData.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />

        <input
          type="number"
          name="rating"
          placeholder="Rating"
          value={formData.rating}
          onChange={handleChange}
        />

        <button type="submit">
          Add Book
        </button>

      </form>

    </div>
  )
}

export default AddBook