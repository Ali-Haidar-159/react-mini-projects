import { useContext } from "react";
import { User } from "./user"
import { UsersContext } from "../Context/UsersContext";

function Users ()
{

    let {usersAll , deleteHandler1} = useContext(UsersContext) ;

    function deleteHandler2(id)
    {
        // alert(id) ;
        deleteHandler1(id) ;
    }

    return (<div id="all">
    
        {usersAll.map(function(item){

            return <User key={item.id} singleUser={item} deleteHandler2={deleteHandler2} />

        })}
    
    </div>)
}

export {Users}