import './Heading.css'
import profilePic from "../../../../assets/profilePic.jpg"
import profileFrame from "../../../../assets/profileframe2.gif"
import bannerFile from "../../../../assets/banner1.mp4"

function Heading() {
    const smallInfo = {
        "username":"SShimuzu",
        "shortname":"Sim!",
        "birthdate": ["March", 19, 2008]
      }

    return (
    <>
    <div className='banner'>
       <video src={bannerFile} autoPlay loop muted playsInline disablePictureInPicture></video>
    </div>
    <div className="heading">
        <div className='profilePic'>
            <img src={profilePic} className='pic'/>
            <img src={profileFrame} className='profileFrame'/>
        </div>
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