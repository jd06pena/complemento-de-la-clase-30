import './App.css'
import { use, useEffect, useState } from 'react'

function App() {
  const [products, setProducts] = useState()

  useEffect(() => {
    getProducts()
  }, [])
  const getProducts = async () => {
    const response = await fetch('http://localhost:3000/products')
    const data = await response.json()
    setProducts(data.products)
  }

  return (
    <>
      <h1>PRODUCTS</h1>
      {products?.map((product) => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <span>{product.price}</span>
        </div>
      ))}
    </>
  )
}

export default App
