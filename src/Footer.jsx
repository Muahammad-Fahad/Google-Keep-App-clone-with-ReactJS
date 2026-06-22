import React from 'react';

const Footer=()=>{
    const year=new Date().getFullYear();
  return(
    <>
    <footer className="footer" style={{textAlign:'center', fontSize:'20px'}}>copyright © {year}</footer>

    </>
  );
}
export default Footer;