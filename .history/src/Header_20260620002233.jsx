import React from 'react';
import img from './img/image.png';
const Header=()=>{
  return(
    <>
    <div className='header'>
    <img src={img} alt='logo' style={{width:'70px',height:''}}/>   
    </div>

    </>
  );
}
export default Header;