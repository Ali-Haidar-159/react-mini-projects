
import {useState , useEffect} from "react"

function useFetch(url)
{
    let [data,setData] = useState(null) ;
    let [isLoading , setIsLoading] = useState(true) ;
    let [error , setErr] = useState(null) ;
    
    useEffect(function(){

        setTimeout(function(){

        fetch(url , {
            method : "GET"
        })
        .then(function(r1){

            if(r1.ok)
            {
                setIsLoading(false) ;
                return r1.json() ;
            }
            else
            {
                throw new Error ("Data is not found !!!") ;
            }

        })
        .then(function(r2){

            setData(function(){
                return r2 ;
            })

        })
        .catch(function(err){
            setErr(err) ;
            setIsLoading(false) ;
        })

        } , 3000)

    } , []) ;

    return {data , isLoading , error }

}
export {useFetch}