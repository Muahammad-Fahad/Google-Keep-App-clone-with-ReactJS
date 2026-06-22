import React from 'react';
import img from './img/image.png';

const Header=()=>{
  return(
    <>
    <div className='header'>
    <img src={img} alt='logo' style={{width:'70px',height:'100px', margin:0}}/> 
    <h1>Fahad keep</h1>  
    </div>

    </>
  );
}
export default Header;