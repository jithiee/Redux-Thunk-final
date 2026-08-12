import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getTaskFromServer } from '../slice/taskSlice';

const TaskList = () => {
    const {tasks , is_Loading , error} = useSelector((state)=> state.tasksInfo)
    
    const dispatch = useDispatch()
    
    
    useEffect(()=>{
        dispatch(getTaskFromServer())
    }, [])
    // console.log(tasks);
    
  return (
    <div>
       <h1>TaskList</h1>
      

    </div>
  );
}

export default TaskList;
