import React from 'react'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

export const Note = () => {
  return (
    <div className='note'>
    <h1>title</h1>
    <br/>
    <p>this is content</p>
    <DeleteOutlinedIcon className='deleteIcon'/>

    </div>
  )
}
export default Note;
