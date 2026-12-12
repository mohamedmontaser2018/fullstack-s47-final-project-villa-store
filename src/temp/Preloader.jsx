import { useEffect, useState } from 'react'

// the template's #js-preloader converted to JSX (class → className, <span></span> → <span />)
function Preloader() {
  const [hide, setHide] = useState(false)
  useEffect(() => { const t = setTimeout(() => setHide(true), 700); return () => clearTimeout(t) }, [])
  return (
    <div id="js-preloader" className={`js-preloader ${hide ? 'loaded' : ''}`}>
      <div className="preloader-inner">
        <span className="dot" />
        <div className="dots"><span /><span /><span /></div>
      </div>
    </div>
  )
}
export default Preloader
