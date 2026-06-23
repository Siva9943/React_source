import './style.css'
import off from './assets/img/offbulb.jpg'
import on from './assets/img/onbulb.jpg'

import React from 'react'
export default class Bulb extends React.Component{
    render() {
        return(
            <>
            <div className='container'>
                <div><h1>BULB</h1></div>
                <div><img src={off}/>
                <button>ON</button></div>
                <div><button className='btn' onClick={()=>change("on")}>OFF</button></div>
            </div>
            </>
        )
    }
}