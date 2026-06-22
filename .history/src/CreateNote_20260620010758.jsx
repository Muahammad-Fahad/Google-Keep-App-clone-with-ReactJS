import React, { useState } from 'react';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';

const CreateNote=()=>{
    const [input, setinput]=useState("");
    const [area, setarea]=useState("Area");

  return(
    <>
    <div className="main_note">
  <form className="form">
    <input type="text" placeholder="Title" autoComplete='off' value={input}/>

    <textarea rows="3" cols="30" placeholder="Write a note..." value={area}></textarea>

    <Button className="plus-sign">
      <AddIcon />
    </Button>
  </form>

    </div>

    </>
  );
}
export default CreateNote;