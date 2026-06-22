import React, { useState } from 'react';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import { Note, Title } from '@mui/icons-material';

const CreateNote=(props)=>{
  const [click, setclick]=useState(false);
    const [input, setinput]=useState({
        title:"",
        content:"",
    });

    const InputEvent=(event)=>{
        const {name,value}=event.target;

        setinput((previous)=>{
          return{
            ...previous,
            [name]:value,
          }
        })
        console.log(value);
    }
    const Buttonclicked=(event)=>{
      props.addNote(input);
      setinput ({
        title:"",
        content:"",
    });
    }
    const Hidebutton=()=>{
      setclick(true);
    }
    const backtonormal=()=>{
      setclick(false);

    }

  return(
    <>
    <div className="main_note" onDoubleClick={backtonormal}>
    <form className="form">
    {
    click?
    <input type="text" 
      placeholder="Title" 
      autoComplete='off' 
      name="title"
      onChange={InputEvent} 
      value={input.title}
      />:null 
      }

    <textarea rows="3" 
      cols="30" 
      placeholder="Write a note..." 
      name="content"
      onChange={InputEvent} 
      value={input.content} onClick={Hidebutton}>

      </textarea>
      {
        click?
    <Button className="plus-sign" onClick={Buttonclicked}>
      <AddIcon />
    </Button>
    :null}
  </form>

    </div>

    </>
  );
}
export default CreateNote;