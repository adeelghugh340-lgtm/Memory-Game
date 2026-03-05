import React, { useState } from 'react'

const Home =({item, id, handleClick})=>{
   const itemClass = item.stat ? " active " + item.stat : ""
  return (
    <div className='home'>
      <div className={"card" + itemClass} onClick={() => handleClick(id)}>
            <img src={item.img} alt="" />
        </div>
       
    </div>
  )
}

export default Home