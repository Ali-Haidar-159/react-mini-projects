import { BrowserRouter, Route, Routes } from "react-router-dom" ;

import {Home} from "../components/Home" ;
import {About} from "../components/About" ;
import {Skills} from "../components/Skills" ;
import {User} from "../components/User" ;

function UserRoute ()
{

    return (<>
    
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Home />}></Route>
                <Route path="/about" element={<About />}></Route>
                <Route path="/skills" element={<Skills />}></Route>
                <Route path="/user/:id" element={<User />}></Route>

            </Routes>

        </BrowserRouter>
    
    
    </>)

}

export {UserRoute}