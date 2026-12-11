import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import Header from '../Components/Header';

const Home = () => {
  return (
   <>
   <Header/>
    <Carousel>
      <Carousel.Item>
       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9m12OJP2Y2xAB9D4TZe-l_B6_h6mVHmwcUCvkxW2oJH1tTi2tppoPHcc&s=10" alt="" height="500" width="100%"/>
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
       
       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0p6UpWX-P64vj03q53mv57O0YmbVVJPFW4Txy6Ajq6g&s" alt="" height="500"  width="100%"/>
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
      
      <img src="https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=" alt="" height="500" width="100%"/>
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
   </>
  )
}

export default Home
