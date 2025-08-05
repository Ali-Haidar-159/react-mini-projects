import { useParams } from "react-router-dom";
import { Navbar } from "./Navbar" ;
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { userHandlerReducer } from "../REDUX/ReduxToolkit";

function User ()
{

    let {id} = useParams() ;

    // console.log(id)

    let allData = useSelector(function(state){
        return state.user ;
    }) ;

    let {isLoading , singleUser}  =allData ;

    let dispatch = useDispatch() ;

    useEffect(function(){

        dispatch(userHandlerReducer(id)) ;

    } , []) ;

    if (isLoading || !singleUser.address || !singleUser.company) {
    return (
        <>
        <Navbar />
        <h1>Loading...</h1>
        </>
    );
    }

    return (<>
        <Navbar />

        <div id="singleUserDetails" style={{ padding: "20px", lineHeight: "1.6" }}>
        <h1>{singleUser.name}</h1>
        <p><strong>Username:</strong> {singleUser.username}</p>
        <p><strong>Email:</strong> {singleUser.email}</p>
        <p><strong>Phone:</strong> {singleUser.phone}</p>
        <p><strong>Website:</strong> {singleUser.website}</p>

        <h3>📍 Address</h3>
        <p>
            <strong>Street:</strong> {singleUser.address.street} <br />
            <strong>Suite:</strong> {singleUser.address.suite} <br />
            <strong>City:</strong> {singleUser.address.city} <br />
            <strong>Zipcode:</strong> {singleUser.address.zipcode} <br />
            <strong>Geo:</strong> Lat: {singleUser.address.geo.lat}, Lng: {singleUser.address.geo.lng}
        </p>

        <h3>🏢 Company</h3>
            <p>
            <strong>Name:</strong> {singleUser.company.name} <br />
            <strong>Catch Phrase:</strong> {singleUser.company.catchPhrase} <br />
            <strong>BS:</strong> {singleUser.company.bs}
        </p>
        </div>
    </>)
}

export {User}