import { useContext } from 'react'
import { apiValue } from '../Data/AllData'

function FunFacts() {
  const { products } = useContext(apiValue)
  const categories = new Set(products.map((p) => p.category)).size
  const facts = [
    [products.length, 'Products available'],
    [categories, 'Categories'],
    [products.filter((p) => p.rating >= 4.5).length, 'Rated 4.5 +'],
  ]
  return (
    <div className="fun-facts">
      <div className="container">
        <div className="row text-center">
          {facts.map(([n, label]) => (
            <div className="col-md-4 py-3" key={label}>
              <h2 className="count-number">{n}</h2>
              <p className="count-text">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default FunFacts
