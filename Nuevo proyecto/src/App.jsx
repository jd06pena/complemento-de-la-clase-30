import './App.css'
import {  useEffect, useState } from 'react'
import './Products.css';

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
  <div className="products-container">
      <h1>PRODUCTS</h1>
      <div className="product-grid">
        {products?.map((product) => (
          <div key={product.id} className="product-card">
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <span>${product.price}</span>
          </div>
        ))}
      </div>
    </div>
</>

  )
}

export default App
