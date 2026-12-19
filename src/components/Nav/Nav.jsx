import { Link } from 'react-router'
import "./Nav.css"

function Nav({ firstlink, secondlink, thirdlink }) {
    return (
        <>
            <div className="navLinks">
                <h1>PROFILE</h1>
                <div className='links'>
                    <Link to={`/${firstlink}`}>Home</Link>
                    <Link to={`/${secondlink}`}>My Projects</Link>
                    <Link to={`/${thirdlink}`}>Chat with me</Link>
                </div>
            </div>
        </>
    )
}

export default Nav