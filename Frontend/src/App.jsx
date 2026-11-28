import { Route, Routes } from "react-router-dom"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import ProductDetails from "./pages/ProductDetails"
import Products from "./pages/Products"
import Service from "./pages/Service"
import Navbar from "./components/Navbar"

const App = () => (
  <>
    <Navbar />
    <main className="mx-auto w-full max-w-6xl px-4 py-6">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
        <Route path="/productDetails/:id" element={<ProductDetails />} />
      </Routes>
    </main>
  </>
)

export default App
