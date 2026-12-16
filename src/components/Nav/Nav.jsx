import "./Nav.css"

function Nav() {
    return (
        <>
            <div className="navLinks">
                <h1>Personal Information</h1>
                <div>
                    <a href="/">Home</a>
                    <a href="/MyProjects">My Projects</a>
                    <a href="/Chat">Chat with me</a>
                </div>
            </div>
        </>
    )
}

export default Nav