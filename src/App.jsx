import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom"

import Home from "./pages/Home"
import BrowseBooks from "./pages/BrowseBooks"
import BookDetails from "./pages/BookDetails"
import AddBook from "./pages/AddBook"
import NotFound from "./pages/NotFound"
import Navbar from "./components/Navbar"

function Layout() {

  const location = useLocation()

  const isNotFound =
    ![
      "/",
      "/add-book"
    ].includes(location.pathname) &&
    !location.pathname.startsWith("/books/") &&
    !location.pathname.startsWith("/book/")

  return (
    <>
      {!isNotFound && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/books/:category"
          element={<BrowseBooks />}
        />

        <Route
          path="/book/:id"
          element={<BookDetails />}
        />

        <Route
          path="/add-book"
          element={<AddBook />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}

export default App