import { Header } from "./components/Header";
import './About.css'


export function About() {

  return (
    <>
    <Header />  
    <div className="Container">
<div className="TOP">

<p className="Skills">
<img src="studying.png" className="HTML1"/>

  Tech Stack
</p>
<img src="html-5.png" className="HTML"/>
<img src="css-3.png" className="HTML" />
<img src="bootstrap.png" className="HTML"/>
<img src="typescript.png" className="HTML"/>
<img src="js.png" className="HTML"/>
<img src="science.png" className="HTML" />
</div>
<div className="BOTTOM">
  <img src="research.png" className="HTML2"/>

<p className="aboutMe"> <p className="Education">
 Learning Journey
</p>
  I’m a self-taught software and web developer driven by curiosity and a passion for building things from scratch. I’ve developed my skills through online resources like freeCodeCamp and SuperSimpleDev, spending hours practicing and improving.
</p>
</div>
    </div>
    </>
  )
}