import { useContext } from "react";
import { UsersContext } from "../Context/UsersContext";

function User ({singleUser})
{

    let {deleteHandler1} = useContext(UsersContext) ;


    return (<div id="card">
    
        <h3>{singleUser.id}</h3>
        <h5>{singleUser.name}</h5>

        <button onClick={function(){deleteHandler1(singleUser.id)}}>Delete</button>
    
    </div>)
}

export {User}