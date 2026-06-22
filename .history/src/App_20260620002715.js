import React from 'react';
import Header from './Header';
import Footer from './Footer';
import createNote from './CreateNote';

const App=()=>{
  return(
    <>
    <Header/>
    <createNote/>
    <Footer/>

    </>
  );
}
export default App;