
import data from "../asset/data.json"
import { Faq } from "./Faq"

function Faqs ()
{

    return <div id="secondDiv">

        {data.map(function(item){
        return <Faq key={item.id} question={item.question} ans={item.ans} />
    })}

    </div>

}

export {Faqs}