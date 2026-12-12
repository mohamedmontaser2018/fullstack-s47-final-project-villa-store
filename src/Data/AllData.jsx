import { createContext, useEffect, useState } from 'react'
import axios from 'axios'

// one context for the whole app: the products list + loading state
const apiValue = createContext({ products: [], loading: true })

function AllData({ children }) {
  const [text, setText] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('https://dummyjson.com/products?limit=0')
      .then((result) => setText(result.data.products))
      .finally(() => setLoading(false))
  }, [])

  return <apiValue.Provider value={{ products: text, loading }}>{children}</apiValue.Provider>
}

export { AllData, apiValue }
