import Nav from "../../components/Nav/Nav.jsx"
import "./Home.css"
import profilePic from "../../assets/profilePic.png"


export function Home() {
    const smallInfo = {
        "username":"SShimuzu",
        "shortname":"Sim!",
        "birthdate": ["March", 19, 2008]
      }

    return (
        <>
            <Nav/>
            <div className="smallinfo">
                <img src={profilePic} size="50" alt="Profile Picture" />
                <div className="info">
                    <h1>Hello,<br />I'm {smallInfo["username"]}</h1>
                    <p>Short Name:<br />{smallInfo["shortname"]}</p>
                    <p>Birthdate:<br />
                    {smallInfo["birthdate"][0]} {smallInfo["birthdate"][1]}, {smallInfo["birthdate"][2]}
                    </p>
                </div>
            </div>
        </>
    )
}