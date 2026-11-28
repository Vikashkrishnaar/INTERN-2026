import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Card, CardContent } from "@/components/ui/card"

const ProductDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    const controller = new AbortController()

    const loadProduct = async () => {
      try {
        const response = await axios.get(
          `https://fakestoreapi.com/products/${encodeURIComponent(id)}`,
          { signal: controller.signal },
        )
        setProduct(response.data)
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError("Unable to load this product. Please try again.")
          console.error("Failed to load product:", requestError)
        }
      }
    }

    void loadProduct()
    return () => controller.abort()
  }, [id])

  if (error) return <p role="alert">{error}</p>
  if (!product) return <p role="status">Loading product...</p>

  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-bold">Product details</h1>
      <Card className="mx-auto max-w-3xl">
        <CardContent className="space-y-4 pt-6">
          <img
            src={product.image}
            alt={product.title}
            className="mx-auto h-72 w-full object-contain"
          />
          <h2 className="text-2xl font-semibold">{product.title}</h2>
          <p className="text-xl">${product.price}</p>
          <p>{product.description}</p>
        </CardContent>
      </Card>
    </section>
  )
}

export default ProductDetails
