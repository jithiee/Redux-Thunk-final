import React from 'react';
import './Navbar.css'
import { Link } from 'react-router-dom';


const Navbar = () => {
  return (
    <div>
        <ul>
             <li> <Link to='/'  className='ink'>task</Link></li>
             <li> <Link to='/tasklist'  className='ink'>task list</Link></li>
        </ul>
    </div>
  );
}

export default Navbar;
