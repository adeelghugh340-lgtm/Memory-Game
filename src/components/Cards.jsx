import React, { useState } from 'react'
import Card from './Card'

const Cards = () => {
    const [items, setItems] = useState([
        { id: 1, img: '/imges/html.png', stat: "" },
        { id: 1, img: '/imges/html.png', stat: "" },
        { id: 2, img: '/imges/css.png', stat: "" },
        { id: 2, img: '/imges/css.png', stat: "" },
        { id: 3, img: '/imges/js.png', stat: "" },
        { id: 3, img: '/imges/js.png', stat: "" },
        { id: 4, img: '/imges/scss.png', stat: "" },
        { id: 4, img: '/imges/scss.png', stat: "" },
        { id: 5, img: '/imges/react.png', stat: "" },
        { id: 5, img: '/imges/react.png', stat: "" },
        { id: 6, img: '/imges/vue.png', stat: "" },
        { id: 6, img: '/imges/vue.png', stat: "" },
        { id: 7, img: '/imges/angular.png', stat: "" },
        { id: 7, img: '/imges/angular.png', stat: "" },
        { id: 8, img: '/imges/nodejs.png', stat: "" },
        { id: 8, img: '/imges/nodejs.png', stat: "" }
    ].sort(() => Math.random() - 0.5))

    const [prev, setPrev] = useState(-1)

    function check(current){
        if(items[current].id == items[prev].id){
            items[current].stat = "correct"
            items[prev].stat = "correct"
            setItems([...items])
            setPrev(-1)
        }else{
            items[current].stat = "wrong"
            items[prev].stat = "wrong"
            setItems([...items])
            setTimeout(() => {
                items[current].stat = ""
                items[prev].stat = ""
                setItems([...items])
                setPrev(-1)
            }, 1000)
        }
    }

    function handleClick(id){
        if(prev === -1){
            items[id].stat = "active"
            setItems([...items])
            setPrev(id)
        }else{
            check(id)
        }
    }
  return (
    <div className="container">
    
          { items.map((item, index) => (
                <Card key={index} item={item} id={index} handleClick={handleClick} />
            )) }
        
        
        </div>
  )
}

export default Cards