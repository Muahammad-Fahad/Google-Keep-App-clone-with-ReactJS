import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import CreateNote from './CreateNote';
import Note from './Note';

const App=()=>{
  const [array, setarray]=useState([]);

  const addNote=(input)=>{

    setarray((prvdata)=>{
      return [...prvdata, input];     
    });
    console.log(input);
  }
  const deleteitem=(id)=>{
    setarray((olddata)=>
      olddata.filter((currdata,index)=>
    {
      return index!==id;
      })

    );

  };
  
  
  return(
    <>
    <Header/>
    <CreateNote addNote={addNote}/>

    {
      array.map((value,index)=>{
        return(
        <Note 
          key={index}
          id={index}
          title={value.title}
          content={value.content}
          deleteItems={deleteitem}
          
        />
        );
      })
    }
    <Footer/>
    </>
  );
}
export default App;