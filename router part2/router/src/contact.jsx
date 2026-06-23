import './home.css'
import {Link} from 'react-router-dom'
export default function Contactinfun(){
    return(
        <div className="container box4">
                <h1>Contact</h1>
                <button><Link to="/about"></Link>Click</button>
        </div>
    )
}