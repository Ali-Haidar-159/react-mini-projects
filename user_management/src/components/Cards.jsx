import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchData } from "../REDUX/ReduxToolkit";

import { Card1 } from "./Card";

function Cards ()
{
    let allData = useSelector(function(state){
        // console.log(state.user.users) ;
        return state.user ;
    }) ;

    let dispatch = useDispatch() ;

    let {isLoading , users } = allData ;

    // console.log(allData) ;   

    useEffect(function(){



    } , [])

    useEffect(function(){
        dispatch(fetchData());
    } , []) ;

    return (<div id="allCards">
    
        {isLoading ? (<h1>Loading...</h1>) : (users.map((item) => (<Card1 key={item.id} id={item.id} name={item.name} email={item.email} website={item.website} />
    ))
)}

    
    </div>)

}

export {Cards}