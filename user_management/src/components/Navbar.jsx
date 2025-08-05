import { NavLink } from "react-router-dom";

function Navbar ()
{

    return (

        <div id="navbar">

            <NavLink className="nav" to="/">Home</NavLink>
            <NavLink className="nav" to="/about">About</NavLink>
            <NavLink className="nav" to="/skills">Skills</NavLink>

        </div>

    )

}

export {Navbar}