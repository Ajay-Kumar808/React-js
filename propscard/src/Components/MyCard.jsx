import React from 'react'
import '../App.css'


const MyCard = ({data}) => {
    console.log(data[0].image);
  return (
    <>
    <div class='cardOuter'>
        <div class="card-image">
            <img src={data[0].image} alt="" />
            <img src={data[1].image} alt="" />
        </div>
        <p class="card-price">
            Price:{data[0].price}
        </p>
         </div>
    </>
  )
}

export default MyCard
