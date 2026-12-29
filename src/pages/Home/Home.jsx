import Heading from "./sections/Heading/Heading.jsx"
import WIP from "../../components/WIP/WIP.jsx"
import "./Home.css"



export function Home() {
    return (
        <>  
            <Heading 
                username="SShimuzu" 
                shortname="Sim!" 
                birthdate={["March", 19, 2008]}
            />

            <div className="cover"> 
                <WIP/>
            </div>
        </>
    )
}