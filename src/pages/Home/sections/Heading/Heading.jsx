import './Heading.css'
import profilePic from "../../../../assets/profilePic.png"
import bannerFile from "../../../../assets/banner.mp4"

function Heading() {
    const smallInfo = {
        "username":"SShimuzu",
        "shortname":"Sim!",
        "birthdate": ["March", 19, 2008]
      }

    return (
    <>
    <div className='banner'>
       <video src={bannerFile} autoPlay loop muted playsInline></video>
    </div>
    <div className="heading">
        <img src={profilePic} alt="Profile Picture" />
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

export default Heading