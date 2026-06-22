import React from 'react';
import img from './img/image.png';
const Header=()=>{
  return(
    <>
    <div className='header'>
    <h1>hello</h1>
    <img src={img} alt='logo' style={{width:'70px',height:'20xp'}}/>   
    </div>

    </>
  );
}
export default Header;