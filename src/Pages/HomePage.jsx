import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import Banner from '../temp/Banner'
import Featured from '../temp/Featured'
import FunFacts from '../temp/FunFacts'
import ProductCard from '../Products/ProductCard'
import { apiValue } from '../Data/AllData'

function HomePage() {
  const { products } = useContext(apiValue)
  const best = [...products].sort((a, b) => b.rating - a.rating).slice(0, 6)
  return (
    <>
      <Banner />
      <Featured />
      <FunFacts />
      <div className="section properties">
        <div className="container">
          <div className="section-heading text-center">
            <h6>| Top Rated</h6>
            <h2>We Provide The Best Products You Like</h2>
          </div>
          <div className="row">
            {best.map((item) => <ProductCard key={item.id} item={item} />)}
          </div>
          <div className="text-center"><NavLink to="/product" className="main-button">See all products</NavLink></div>
        </div>
      </div>
    </>
  )
}
export default HomePage
