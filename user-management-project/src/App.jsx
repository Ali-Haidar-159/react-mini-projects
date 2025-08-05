import { useReducer } from "react";

import "./CSS/style.css"
import data from "./Assets/data.json" ;

import {Users} from "./components/users" ;
import {NewUser} from "./components/NewUser"

import { UsersContext } from "./Context/UsersContext";

function App()
{
    function reducerFun (presentState , action)
    {
        if(action.type === "DELETE")
        {  
            return {
                // ...presentState,
                allUsers: action.payload
            }; 
        }
        else if(action.type === "ADD")
        {  
            let newUser = {
                id : new Date().getTime().toString() ,
                name : action.payload
            } ;
            return {
                // ...presentState,
                allUsers: [...presentState.allUsers , newUser ]
            }; 
        }
    }

    let [allState , dispatch] = useReducer(reducerFun , {


        allUsers : data ,

    }) ;

    function deleteHandler1(id)
    {
        // alert(id) ;

        let usersAfterDelete = allState.allUsers.filter(function(item){
            return item.id !== id ;
        })

        dispatch({
            type : "DELETE" ,
            payload : usersAfterDelete
        })

    }

    function newUserData (name)
    {
        // alert(name) ;
        dispatch({
            type : "ADD" , 
            payload : name
        })
    }

    return (<>

        <UsersContext.Provider value={{usersAll : allState.allUsers , deleteHandler1 , newUserData}}>

            <NewUser/>    
            <Users/>

        </UsersContext.Provider>

        
    
    </>) ;
}

export {App}