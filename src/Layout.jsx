import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import AllTemp from './temp/AllTemp'
import Footer from './temp/Footer'

// one layout for all routes: header parts + <Outlet/> (the current page) + footer
function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <AllTemp />
      <main><Outlet /></main>
      <Footer />
    </>
  )
}
export default Layout
