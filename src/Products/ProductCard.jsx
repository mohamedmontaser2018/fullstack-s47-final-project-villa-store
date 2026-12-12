import { NavLink } from 'react-router-dom'
import { useCart } from 'react-use-cart'

function ProductCard({ item }) {
  const { addItem, inCart } = useCart()
  return (
    <div className="col-lg-4 col-md-6">
      <div className="item">
        <NavLink to={`/details/${item.id}`}><img src={item.thumbnail} alt={item.title} /></NavLink>
        <span className="category">{item.category}</span>
        <h6>${item.price}</h6>
        <h4><NavLink to={`/details/${item.id}`}>{item.title}</NavLink></h4>
        <ul>
          <li>Brand: <span>{item.brand || '—'}</span></li>
          <li>Rating: <span>{item.rating} / 5</span></li>
          <li>Stock: <span>{item.stock}</span></li>
        </ul>
        <div className="d-flex gap-2">
          <NavLink to={`/details/${item.id}`} className="main-button dark"><i className="fa fa-eye"></i> Details</NavLink>
          <button className="main-button" onClick={() => addItem(item)}>
            <i className="fa fa-cart-plus"></i> {inCart(item.id) ? 'Add more' : 'Add To Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
export default ProductCard
