import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { SkillCard } from "./skillCard";
import { deleteDataFromMyAPI, fetchDataFromMyAPI } from "../REDUX/ReduxToolkit";

function SkillCards()
{

    let {skills} = useSelector(function(state){

        return state.user ;

    });
    let dispatch = useDispatch() ;


    useEffect(function(){

        dispatch(fetchDataFromMyAPI())

    } , []);

    function deleteHandler(id)
    {
        // alert(id) ;
        dispatch(deleteDataFromMyAPI(id))
    }

    return (<div id="allSkillCards">
    
        {skills.map(function(item){

            return <SkillCard deleteHandler1={deleteHandler} id={item.id} key={item.id} name={item.name} category={item.category} level={item.level} / >
                
        })}
        
    </div>)
}

export {SkillCards}