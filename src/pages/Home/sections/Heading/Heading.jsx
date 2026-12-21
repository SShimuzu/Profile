import './Heading.css'
import profilePic from "../../../../assets/pictures/profilePic.jpg"
import profileFrame from "../../../../assets/frames/profileframe3.gif"
import bannerFile from "../../../../assets/banners/banner1.mp4"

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
            <p className="p1">Short Name:<br />{shortname}</p>
            <p className="p2">Birthdate:<br />
            {birthdate[0]} {birthdate[1]}, {birthdate[2]}
            </p>
        </div>
    </div>
    </>
    )
}

export default Heading