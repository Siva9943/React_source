import "./style.css"
import React from "react"
function Card(data) {
    console.log(data)
    let {data:{pic,head,where,imagepad}} = data
    return (
        <div className={`card ${where}`}>
            <div className={`profile ${imagepad}`}>
                <img src={pic} alt=""/>
            </div>
            <div className="content">
                <h1>{head}</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto corrupti adipisci earum neque, 
                at sapiente eveniet doloribus sed non similique quo! Laudantium quis ipsum blanditiis!</p>
                <button>Join now</button>
            </div>
        </div>
    )
}

export default Card