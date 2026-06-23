import { useState } from "react";
import pic from "./assets/pic.jpg";
import gif from "./assets/gif.gif";
import ice from "./assets/ice.png"
import './task.css'



export default function Task() {
    const [change, setChange] = useState(true);

    const cli = () => {
        setChange(change => !change); 
    };
    const cli1 = () => {
        setChange(change => !change); 
    };

    return (
        <div className={`container ${change ? 'deactive' : 'active' }`}>
            <div className="box">
                {/* <div className="hide">
                    {change ?  null: <h1>Six</h1>}
                    {change ?  null: <img className="ice" src={ice}/>}
                </div> */}
                <div className="images">
                    <img src={change ? pic : gif} className="images" alt="animation" />
                </div>
                <div className="buttons">
                    <button onClick={cli}>Play</button>
                    <button onClick={cli1}>Stop</button>
                </div>
                
            </div>
            
        </div>
    );
}
