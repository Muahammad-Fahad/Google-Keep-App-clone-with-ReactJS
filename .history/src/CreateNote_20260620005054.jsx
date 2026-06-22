import React from 'react';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';

const CreateNote=()=>{
  return(
    <>
    <div className='main_note'>
    <input type='text' placeholder='Title' />
    <textarea rows="" column="" placeholder='Write a note...'>
    </textarea>
     <Button className='plus-sign'>
     <AddIcon/>
     </Button>


    </div>

    </>
  );
}
export default CreateNote;