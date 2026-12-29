import { Link } from 'react-router'
import { useState } from "react";
import "./Nav.css"

function Nav({ firstlink, secondlink, thirdlink }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            <div className={`navLinks ${isOpen ? "open" : ""}`}>
                <h1>PROFILE</h1>
                <div id="routes">
                    <Link onClick={toggleMenu} to={`/${firstlink}`}>About me</Link>
                    <Link onClick={toggleMenu} to={`/${secondlink}`}>Projects</Link>
                    <Link onClick={toggleMenu} to={`/${thirdlink}`}>Feedback</Link>
                </div>
                <button onClick={toggleMenu}>MENU</button>
            </div>
        </>
    )
}

export default Nav