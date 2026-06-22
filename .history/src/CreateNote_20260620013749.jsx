import React, { useState } from 'react';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import { Title } from '@mui/icons-material';

const CreateNote=()=>{
    const [input, setinput]=useState({
        title:"",
        content:"",
    });

    const InputEvent=(event)=>{
        console.log(event.target.default);

    }

  return(
    <>
    <div className="main_note">
  <form className="form">
    <input type="text" placeholder="Title" autoComplete='off' onChange={InputEvent} value={input.title}/>

    <textarea rows="3" cols="30" placeholder="Write a note..." onChange={InputEvent} value={input.content}></textarea>

    <Button className="plus-sign">
      <AddIcon />
    </Button>
  </form>

    </div>

    </>
  );
}
export default CreateNote;