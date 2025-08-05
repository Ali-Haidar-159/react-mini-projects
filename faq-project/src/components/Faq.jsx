import { useState } from "react"

function Faq (props)
{

    let [toggle , setToggle] = useState(false) ;

    return <div id="thirdDiv">

            <div>
                <h2>{props.question}</h2>
                <p>{toggle && props.ans}</p>
            </div>
            <div>
                <button onClick={function(){setToggle(!toggle)}}>{toggle ? "-" : "+"}</button>
            </div>

    </div>
}

export{Faq}