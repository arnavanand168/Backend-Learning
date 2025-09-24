import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';
import axios from 'axios'
function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('/api/products')
    .then((response) => {
      setProducts(response.data);
    }
  )
    .catch((error) => {
      console.log('Error fetching products:', error);
    }
  )
  }, []);
  return (
    <>
      <h1>Product List</h1>
      <p>No. of Products : {products.length}</p>
      {
        products.map((product, idx) => (
          <div key={product.id}> 
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
          </div>
        ))
      }
    </>
  )
}

export default App
