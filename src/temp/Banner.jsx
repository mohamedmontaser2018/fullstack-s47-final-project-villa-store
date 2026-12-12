import { useEffect, useState } from 'react'

// in class: react-owl-carousel (needs jQuery on window → runtime error);
// here a small React slider with useState + setInterval does the same job
const slides = [
  { city: 'Toronto,', country: 'Canada', title: <>Hurry!<br />Get the Best Villa for you</>, img: 'https://mdbcdn.b-cdn.net/img/new/slides/198.webp' },
  { city: 'Melbourne,', country: 'Australia', title: <>Be Quick!<br />Get the best villa in town</>, img: 'https://mdbcdn.b-cdn.net/img/new/slides/192.webp' },
  { city: 'Miami,', country: 'South Florida', title: <>Act Now!<br />Get the highest level penthouse</>, img: 'https://mdbcdn.b-cdn.net/img/new/slides/194.webp' },
]

function Banner() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [])
  const go = (d) => setI((n) => (n + d + slides.length) % slides.length)

  return (
    <div className="main-banner">
      {slides.map((s, idx) => (
        <div key={idx} className={`item ${idx === i ? 'active' : ''}`} style={{ backgroundImage: `url(${s.img})` }}>
          <div className="header-text container">
            <span className="category">{s.city} <em>{s.country}</em></span>
            <h2>{s.title}</h2>
          </div>
        </div>
      ))}
      <div className="owl-nav">
        <button className="owl-prev" onClick={() => go(-1)} aria-label="Previous"><i className="fa fa-angle-left"></i></button>
        <button className="owl-next" onClick={() => go(1)} aria-label="Next"><i className="fa fa-angle-right"></i></button>
      </div>
    </div>
  )
}
export default Banner
