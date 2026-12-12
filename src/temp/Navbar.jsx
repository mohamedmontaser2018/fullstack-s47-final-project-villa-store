import { NavLink } from 'react-router-dom'
import { useCart } from 'react-use-cart'

function Navbar() {
  const { totalItems } = useCart()
  return (
    <header className="header-area header-sticky">
      <div className="container">
        <nav className="navbar navbar-expand-lg main-nav">
          {/* ***** Logo Start ***** */}
          <NavLink to="/" className="logo"><h1>Villa</h1></NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainMenu" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          {/* ***** Menu Start ***** */}
          <div className="collapse navbar-collapse" id="mainMenu">
            <ul className="nav ms-auto align-items-lg-center">
              <li><NavLink to="/" end>Home</NavLink></li>
              <li><NavLink to="/product">Properties</NavLink></li>
              <li><NavLink to="/contact">Contact Us</NavLink></li>
              <li>
                <NavLink to="/cart" className="cart-link">
                  <i className="fa fa-cart-shopping"></i> Cart
                  {totalItems > 0 && <span className="badge rounded-pill ms-1">{totalItems}</span>}
                </NavLink>
              </li>
              <li><NavLink to="/contact" className="schedule"><i className="fa fa-calendar"></i> Schedule a visit</NavLink></li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  )
}
export default Navbar
