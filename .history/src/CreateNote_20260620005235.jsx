import React from 'react';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';

const CreateNote=()=>{
  return(
    <>
    <div className='main_note'>
    <form>
    <input className='input' type='text' placeholder='Title' />
    <textarea rows="" column="" placeholder='Write a note...'>
    </textarea>
     <Button className='plus_sign'>
     <AddIcon/>
     </Button>
     </form>


    </div>

    </>
  );
}
export default CreateNote;