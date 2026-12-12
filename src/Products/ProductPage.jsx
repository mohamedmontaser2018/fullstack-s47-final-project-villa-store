import { useContext, useState } from 'react'
import { apiValue } from '../Data/AllData'
import ProductCard from './ProductCard'

function ProductPage() {
  const { products, loading } = useContext(apiValue)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const categories = ['all', ...new Set(products.map((p) => p.category))]

  const shown = products.filter((item) =>
    (category === 'all' || item.category === category) &&
    (search === '' || item.title.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <>
      <div className="page-heading"><div className="container"><span className="breadcrumb">Home / Properties</span><h3>Products</h3></div></div>
      <div className="section properties">
        <div className="container">
          <ul className="properties-filter">
            {categories.map((c) => (
              <li key={c}><button className={c === category ? 'is_active' : ''} onClick={() => setCategory(c)}>{c === 'all' ? 'Show All' : c}</button></li>
            ))}
          </ul>
          <input className="form-control search mb-5" placeholder="Search products..." onChange={(e) => setSearch(e.target.value)} />
          {loading && <div className="text-center py-5"><div className="spinner-border"></div></div>}
          {!loading && shown.length === 0 && <p className="text-center">No products match “{search}”.</p>}
          <div className="row">
            {shown.map((item) => <ProductCard key={item.id} item={item} />)}
          </div>
        </div>
      </div>
    </>
  )
}
export default ProductPage
