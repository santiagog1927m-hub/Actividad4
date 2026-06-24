//import React from 'react'
import "./Nav.css";

import {useNavigate} from 'react-router-dom'


function Nav() {

const navigate = useNavigate()

const irContacto = () => {

  navigate('/contact')

}

  return (
    <div className="nav">

      <h2>yo soy el navbar</h2>

      <button onClick={irContacto}>Ir a Contact</button>

      <button onClick={() => navigate("/contact6")}>Ir a Contact6</button>

      </div>
  );
}

export default Nav;
