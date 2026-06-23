import './navbar.css'
export default function Navbar(){

    return(
        <>
        <div className="nav">
            <div>
                <h1>React.js</h1>
            </div>
            <div>
                <ol>
                    <li>Home</li>
                    <li>About</li>
                    <li>Register</li>
                    <li>Login</li>
                    <li>Profile</li>
                </ol>
            </div>
        </div>
        </>
    )
}