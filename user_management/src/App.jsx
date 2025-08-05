// import 'bootstrap/dist/css/bootstrap.min.css';
import "./CSS/style.css" ;

import { Provider } from "react-redux";

import { UserRoute } from "./Routers/UserRoute" ;
import { myStore } from "./REDUX/store";

function App ()
{

    return (

        <div id="mainDiv">

            <Provider store={myStore}>

                <UserRoute />

            </Provider>

        </div>

    )

}

export {App}