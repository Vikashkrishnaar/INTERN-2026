import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const Products = () => {
  const [products, setProducts] = useState([])
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    const loadProducts = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products", {
          signal: controller.signal,
        })
        setProducts(response.data)
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError("Unable to load products. Please try again.")
          console.error("Failed to load products:", requestError)
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadProducts()
    return () => controller.abort()
  }, [])

  if (isLoading) return <p role="status">Loading products...</p>
  if (error) return <p role="alert">{error}</p>

  return (
    <section>
      <h1 className="mb-6 text-4xl font-bold">Products</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Card key={product.id}>
            <CardHeader>
              <CardTitle className="text-lg">{product.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <img
                src={product.image}
                alt={product.title}
                className="h-40 w-full object-contain"
              />
              <p className="font-medium">${product.price}</p>
              <Link
                className="inline-flex rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground hover:opacity-80"
                to={`/productDetails/${product.id}`}
              >
                View details
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default Products
