import { Header } from './components/Header'
import { useRef } from 'react';
import  emailjs  from '@emailjs/browser';
import './ContactMe.css'


export function ContactMe() {
const form = useRef();

const sendEmail = (e) => {
    e.preventDefault(); // Prevent page reload

    emailjs.sendForm(
      'service_doln836',   // Replace with your Service ID
      'template_bbdjtrs',  // Replace with your Template ID
      form.current,
      'L_jdN1nuUj180s_aZ'    // Replace with your Public Key
    )
    .then((result) => {
        console.log(result.text);
        alert('Message sent! ✅');
        e.target.reset(); // Clear form after sending
    }, (error) => {
        console.log(error.text);
        alert('Failed to send message ❌');
    });
  };


  return (
    <>
    <Header />
<div>
  <div>
    <p className="aboutMe1">
<p className="PP1">
Reach Out: Let's Create Something Together
</p>
    </p>
  </div>
  <form className="div1" ref={form} onSubmit={sendEmail}>
<input type="text" name="name" className="Name" placeholder="Name" required/>
<input type="email" name="email" className="Email" placeholder="Email" required />
<input type="text" name="subject" className="Subject" placeholder="Subject" required/>
<textarea name="message" className="Message" placeholder="Message" required/>
<button type="submit" className="b1">
  Send
</button>
<p className="n1">
  <p className="n2">
  Email: lorikmirena@gmail.com
</p>
</p>

  </form>
</div>

    </>
  )
}