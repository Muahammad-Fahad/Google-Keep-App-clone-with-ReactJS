import React from 'react';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';

const CreateNote = () => {
  return (
    <div className="main_note">
      <form>
        <input type="text" placeholder="Title" />

        <textarea
          rows="5"
          cols="30"
          placeholder="Write a note..."
        ></textarea>

        <Button className="plus-sign">
          <AddIcon />
        </Button>
      </form>
    </div>
  );
};

export default CreateNote;