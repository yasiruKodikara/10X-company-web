import React, { useEffect, useState } from 'react'
import './homepage.css'
import NaviBar from '../component/NaviBar'
import Footer from '../component/Footer'
import bgVideo from '../videos/background.mp4';
import Service from '../component/Service';
import Tec from '../component/Tec';
import Teamm from '../component/Teamm';



const messages = [
  "Our Goal is <br/>Customer Satisfaction",
  "Innovating <br/>Digital Solutions",
  "Empowering <br/>Your Business",
  "Building the <br/>Future Together"
]




function Homepage() {

  const [current, setCurrent] = useState(0)
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // Start fade out
      setTimeout(() => {
        setCurrent(prev => (prev + 1) % messages.length);
        setFade(true); // Fade in new message
      }, 500); // Duration matches CSS transition
    }, 3000);
    return () => clearInterval(interval);
  }, []);


  return (
    <>
    <NaviBar/>
    <main className='mainhome'>
      <video
        className="bg-video"
        src="https://res.cloudinary.com/dmg5f6opa/video/upload/v1760457305/background_trmnjb.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
        <div className='para'>
          <h1
            className={`animated-heading ${fade ? 'fade-in' : 'fade-out'}`}
            dangerouslySetInnerHTML={{ __html: messages[current] }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <button  class='contact-btn' >Contact</button>
          
        </div>
    </main>
    <Service/>
    <Tec/>
    <Teamm/>
    <Footer/>
    
    </>
  )
}

export default Homepage