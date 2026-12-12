import Preloader from './Preloader'
import SubNav from './SubNav'
import Navbar from './Navbar'

// the parts every page shares (top of the page)
function AllTemp() {
  return (
    <>
      <Preloader />
      <SubNav />
      <Navbar />
    </>
  )
}
export default AllTemp
