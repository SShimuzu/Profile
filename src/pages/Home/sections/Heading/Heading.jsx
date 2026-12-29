import './Heading.css'

function Heading({ username, shortname, birthdate }) {
    // eslint-disable-next-line react-hooks/purity
    const randomize = (amount) => Math.floor(Math.random() * amount) + 1;

    const totalPictures = 1;
    const totalFrames = 3;
    const totalBanners = 1;

    return (
    <>
    <div className='banner'>
        <video 
            src={`/Profile/customizations/banners/banner${randomize(totalBanners)}.mp4`}  
            autoPlay loop muted playsInline disablePictureInPicture></video>
    </div>
    <div className="heading">
        <div className='profilePic'>
            <img 
                src={`/Profile/customizations/pictures/profilePic${randomize(totalPictures)}.jpg`} 
                className='pic'/>
            <img 
                src={`/Profile/customizations/frames/profileframe${randomize(totalFrames)}.gif`} 
                className='profileFrame'/>
        </div>
        <div className="info">
            <h1>Hello,<br />I'm {username}</h1>
            <p className="p1">Short Name:<br />{shortname}</p>
            <p className="p2">Birthdate:<br />
            {birthdate[0]} {birthdate[1]}, {birthdate[2]}
            </p>
        </div>
    </div>
    <div className="gblock"/>
    </>
    )
}

export default Heading