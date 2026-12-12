function SubNav() {
  return (
    <div className="sub-header">
      <div className="container d-flex justify-content-between flex-wrap gap-2">
        <ul className="info list-unstyled d-flex gap-4 m-0">
          <li><i className="fa fa-envelope me-2"></i>info@villa-store.example</li>
          <li><i className="fa fa-map me-2"></i>Sunny Isles Beach, FL 33160</li>
        </ul>
        <ul className="social-links list-unstyled d-flex gap-3 m-0">
          <li><a href="#"><i className="fab fa-facebook"></i></a></li>
          <li><a href="#"><i className="fab fa-x-twitter"></i></a></li>
          <li><a href="#"><i className="fab fa-linkedin"></i></a></li>
          <li><a href="#"><i className="fab fa-instagram"></i></a></li>
        </ul>
      </div>
    </div>
  )
}
export default SubNav
