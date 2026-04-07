import { Link } from 'react-router-dom'
import './Header.css'



export function Header() {



function HandleGitHub() {
window.open('https://github.com/LorikMirena', '_blank')
}
function HandleLinkedin() {
  window.open('https://www.linkedin.com/in/guts-undefined-b2837b3a2/', '_blank')
}
function HandleInstagram() {
  window.open('https://instagram.com/lorikmirena/', '_blank')
}
function HandleFacebook() {
  window.open('https://www.facebook.com/profile.php?id=100068882526235', '_blank')
}


  return (
  <>
  <div className="Header-Navbar">
    <div className="nav-left">

<img className="Img1" src="code.png" alt="Code Icon" />

    </div>
    <div className="nav-middle">
<div className="nav-middle-left">
 <Link to="/" className="Home">Home</Link>
   <img className="Img2" src="home.png" alt="Code Icon"/>
</div>

<div className="nav-middle-right">
<Link to="/about" className="Home1">About</Link>
<img className="Img3" src="info.png" alt="Code Icon"/>
</div>

    </div>
    <div className="nav-right">
<img className="Git" src="github.png" alt="Code Icon" onClick={HandleGitHub}/>
<img className="Git" src="linkedin (1).png" alt="Code Icon" onClick={HandleLinkedin} />
<img className="Git" src="instagram-logo.png" alt="Code Icon" onClick={HandleInstagram} />
<img className="Git" src="facebook.png" alt="Code Icon" onClick={HandleFacebook} />
    </div>
  </div>

  </>
  )
}

