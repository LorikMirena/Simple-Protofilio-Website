import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Header } from './components/Header'
import { ContactMe } from './ContactMe';
import './HomePage.css'


export function HomePage() {
 
const navigate = useNavigate()

function GoToContactMe() {
navigate("/ContactMe");
}


function DownloadCv() {
  const link = document.createElement('a');
  link.href = '/Lorik_Mirena_FlowCv_Resume_2026-04-08.pdf';
  link.download = 'Lorik_Mirena_CV.pdf';
  link.click();
}

return (
<>
<Header />

<div className="container">
  <div className="Description">
   <div className="Top">
    <img src="programmer.png" className="Programmer"/>
   </div>
      <div className="Bottom">
        <p className="Lorik-Mirena">
       <strong className="IamLiki1"> Hi I am </strong><strong className="Liki">Lorik Mirena</strong>
           
        </p>
        <p className="about-desc">
          <strong className="IamLiki">
            I’m a passionate Web Developer and Software Engineer focused on building modern, responsive applications with React.
          </strong>

    </p>
      </div>
    


  </div>
  <div>
<img src="computer-engineer (1).png" className="Computer-Engineer"/>
<button className="B1" onClick={GoToContactMe}>
  Contact Me
  </button>
  <button className="B2" onClick={DownloadCv}>
 Download CV
  </button>
  </div>
</div>

</>
)
}