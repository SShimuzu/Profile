import { Link } from 'react-router'
import { useState } from "react";
import "./Nav.css"
import navOpeningfile from "../../assets/sfx/navOpening.mp3"
import navClosingfile from "../../assets/sfx/navClosing.mp3"
import mouseOverfile from "../../assets/sfx/mouseOver.mp3"


let navOpening = new Audio(navOpeningfile)
let navClosing = new Audio(navClosingfile)
let mouseOver = new Audio(mouseOverfile)

function Nav({ firstlink, secondlink, thirdlink }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
        if (!isOpen) navOpening.play(); else navClosing.play();
    };    

    return (
        <>
            <div className={`navLinks ${isOpen ? "open" : ""}`}>
                <h1>PROFILE</h1>
                <div id="routes">
                    <Link 
                        className="navlink" 
                        onClick={toggleMenu} 
                        onMouseEnter={() => mouseOver.play()} 
                        to={`/${firstlink}`}>
                    About me
                    </Link>
                    <Link 
                        className="navlink" 
                        onClick={toggleMenu} 
                        onMouseEnter={() => mouseOver.play()} 
                        to={`/${secondlink}`}>
                    Projects
                    </Link>
                    <Link 
                        className="navlink" 
                        onClick={toggleMenu} 
                        onMouseEnter={() => mouseOver.play()} 
                        to={`/${thirdlink}`}>
                    Feedback
                    </Link>
                </div>
                <button onClick={toggleMenu}>MENU</button>
            </div>
        </>
    )
}

export default Nav