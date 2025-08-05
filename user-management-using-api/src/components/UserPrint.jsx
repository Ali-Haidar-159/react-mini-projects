import {Card} from "react-bootstrap" ;

import { useFetch } from "../Hooks/useFetch";


function UserPrint ()
{

    let obj = useFetch("https://jsonplaceholder.typicode.com/todos") ;

    let loadingMessage = "Data Is Loading ... " ;
    
    return (

        <div>

            {obj.isLoading && loadingMessage} 

            {obj.error && <p style={{color:"red"}}>{obj.error.message}</p>}

            {obj.data && obj.data.map(function(item,index){

                return <div >

                        <Card className="card-container" key={index}>

                            <Card.Title>{item.title}</Card.Title>
                            <Card.Link>{item.completed}</Card.Link>

                        </Card>

                    </div>

            })}

        </div>

    ) ;
}

export {UserPrint}