import React from 'react'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

export const Note = (props) => {
  const Itemdel=()=>{
    props.deleteItems(props.id);
  }
  return (
    <div className='note'>
    <h1>{props.title}</h1>
    <br/>
    <p>{props.content}</p>
    <button className='btn' onClick={Itemdel}>
      <DeleteOutlinedIcon className='deleteIcon'/>
    </button>

    </div>
  )
}
export default Note;
