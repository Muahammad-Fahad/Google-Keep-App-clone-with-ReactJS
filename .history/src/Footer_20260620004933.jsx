import React from 'react';

const Footer=()=>{
    const year=new Date().getFullYear();
  return(
    <>
    <h1 className="footer">copyright © {year}</h1>
    <footer className="footer">copyright © {year}></footer>

    </>
  );
}
export default Footer;