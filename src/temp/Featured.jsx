import { useState } from 'react'

const faq = [
  ['Best useful links ?', 'Browse every product, open its details page and add it to your cart — the data comes from dummyjson.com through one React context.'],
  ['How does this work ?', 'The products are loaded once in AllData (axios + useEffect) and shared with useContext; the cart is kept by react-use-cart.'],
  ['Why is it the best ?', 'Because every page reads the same data without calling the API again.'],
]

function Featured() {
  const [open, setOpen] = useState(0)
  return (
    <div className="featured section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <div className="left-image">
              <img src="https://mdbcdn.b-cdn.net/img/new/standard/city/041.webp" alt="featured" className="w-100 rounded-4" />
            </div>
          </div>
          <div className="col-lg-7">
            <div className="section-heading">
              <h6>| Featured</h6>
              <h2>Best Appartment &amp; Sea view</h2>
            </div>
            <div className="accordion-list">
              {faq.map(([q, a], idx) => (
                <div key={idx} className={`acc-item ${open === idx ? 'open' : ''}`}>
                  <button onClick={() => setOpen(open === idx ? -1 : idx)}>{q}<i className="fa fa-chevron-down"></i></button>
                  {open === idx && <p>{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Featured
