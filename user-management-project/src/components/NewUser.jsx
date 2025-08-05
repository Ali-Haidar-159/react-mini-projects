import { useContext, useState } from "react";
import { UsersContext } from "../Context/UsersContext";

function NewUser ()
{
    let [name , setName] = useState("") ;

    let {newUserData} = useContext(UsersContext) ;

    function changeHandler(e)
    {
        setName (function(){
            return e.target.value
        }) ;
    }

    function submitHandler(e)
    {
        e.preventDefault() ;
        newUserData(name)
    }

    return <div>

        <form onSubmit={submitHandler}>

            <label htmlFor="name">Name : </label>
            <input  onChange={changeHandler} type="text" />
            <button type="submit">Add</button>

        </form>

    </div>

}

export {NewUser}