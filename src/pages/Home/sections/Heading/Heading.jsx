import './Heading.css'
import profilePic from "../../../../assets/profilePic.jpg"
import profileFrame from "../../../../assets/profileframe2.gif"
import bannerFile from "../../../../assets/banner1.mp4"

function Heading({ username, shortname, birthdate }) {
    return (
    <>
    <div className='banner'>
       <video src={bannerFile} autoPlay loop muted playsInline disablePictureInPicture></video>
    </div>
    <div className="heading">
        <div className='profilePic'>
            <img src={profilePic} className='pic'/>
            <img src={profileFrame} className='profileFrame'/>
            <div className='gblock'/>
        </div>
        <div className="info">
            <h1>Hello,<br />I'm {username}</h1>
            <p>Short Name:<br />{shortname}</p>
            <p>Birthdate:<br />
            {birthdate[0]} {birthdate[1]}, {birthdate[2]}
            </p>
        </div>
    </div>
    </>
    )
}

export default Heading