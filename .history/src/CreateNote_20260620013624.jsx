import React, { useState } from 'react';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import { Title } from '@mui/icons-material';

const CreateNote=()=>{
    const [input, setinput]=useState({
        title:"",
        content:"",
    });

  return(
    <>
    <div className="main_note">
  <form className="form">
    <input type="text" placeholder="Title" autoComplete='off' onChange='inputEvent' value={input.title}/>

    <textarea rows="3" cols="30" placeholder="Write a note..." onChange='inputEvent' value={input.content}></textarea>

    <Button className="plus-sign">
      <AddIcon />
    </Button>
  </form>

    </div>

    </>
  );
}
export default CreateNote;