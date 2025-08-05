import "./CSS/style.css" ;
import { Faqs } from "./components/Faqs"

function App ()
{
    return <div id="mainSection">

            <h1 style={{textAlign:"center"}}>All The FAQ's Here</h1> 

            <div id="mainDiv">

                <Faqs />

            </div>

    </div>
}

export {App}