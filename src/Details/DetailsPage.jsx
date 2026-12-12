import { useContext, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { useCart } from 'react-use-cart'
import { apiValue } from '../Data/AllData'

function DetailsPage() {
  const { id } = useParams()
  const { products, loading } = useContext(apiValue)
  const { addItem, getItem } = useCart()
  const item = products[id - 1]           // ids start at 1, indexes at 0
  const [img, setImg] = useState(0)

  if (loading) return <div className="text-center py-5"><div className="spinner-border"></div></div>
  if (!item) return <h3 className="text-center py-5">Product not found</h3>
  const inCart = getItem(item.id)

  return (
    <>
      <div className="page-heading"><div className="container"><span className="breadcrumb">Home / Product Details</span><h3>{item.title}</h3></div></div>
      <div className="single-property section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <div className="main-image"><img src={item.images[img] || item.thumbnail} alt={item.title} /></div>
              <div className="d-flex gap-2 mt-3 flex-wrap">
                {item.images.map((src, i) => (
                  <img key={src} src={src} alt="" className={`thumb ${i === img ? 'active' : ''}`} onClick={() => setImg(i)} />
                ))}
              </div>
              <div className="main-content mt-4">
                <span className="category">{item.category}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="info-table">
                <ul>
                  <li><h4>{item.brand || '—'}</h4><span>Brand</span></li>
                  <li><h4>{item.stock}</h4><span>In stock</span></li>
                  <li><h4>{item.discountPercentage}%</h4><span>Discount</span></li>
                  <li><h4>{item.rating} / 5</h4><span>Rating</span></li>
                  <li><h4>${item.price}</h4><span>Price</span></li>
                </ul>
              </div>
              <button className="main-button w-100 mt-4" onClick={() => addItem(item)}>
                <i className="fa fa-cart-plus"></i> Add To Cart {inCart && `(${inCart.quantity} in cart)`}
              </button>
              <NavLink to="/product" className="main-button dark w-100 mt-2 text-center">Continue Shopping</NavLink>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
export default DetailsPage
