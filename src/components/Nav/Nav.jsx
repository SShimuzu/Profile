import { Link } from 'react-router'
import "./Nav.css"

function Nav() {
    return (
        <>
            <div className="navLinks">
                <h1>Personal Information</h1>
                <div>
                    <Link to="/">Home</Link>
                    <Link to="/MyProjects">My Projects</Link>
                    <Link to="/Chat">Chat with me</Link>
                </div>
            </div>
        </>
    )
}

export default Nav