import React from 'react'

const Womencollection = (props) => {
    const {title,image1,image2,image3,image4,image5,image6}=props.ladiesFashion
  return (
    <div className='WomansCollection'>
       <h2>{title}</h2>
       <div className='ladiesbanner'>
            <img src="assets/LadiesBanner.gif"></img>
       </div>
           <div className='ladiesImages'>
            <img src={image1}></img>
            <img src={image2}></img>
            <img src={image3}></img>
            <img src={image4}></img>
            <img src={image5}></img>
            <img src={image6}></img>
            
           </div>
    </div>
   
  )
}

export default Womencollection