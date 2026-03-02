import React, {useState} from 'react'


function TodoList() {


    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    function handleChange(event){
        setNewTask(event.target.value);

    }
    function addtask(){
        if(newTask.trim() !== ""){
        setTasks([...tasks, newTask]);
        setNewTask("");
        }

    }
    function deletetask(index){
        const updatedtask = tasks.filter((_, i) => i !== index);
        setTasks(updatedtask);
    }
    function movetaskup(index){
        if(index > 0){
            const updatedtask = [...tasks];
            [updatedtask[index],updatedtask[index-1]] = [updatedtask[index-1], updatedtask[index]];
            setTasks(updatedtask);
        }
        
    }
    function movetaskdown(index){
        if(index < tasks.length - 1){
            const updatedtask = [...tasks];
            [updatedtask[index],updatedtask[index+1]] = [updatedtask[index+1], updatedtask[index]];
            setTasks(updatedtask);
        }
        
    }

    return(
        <div class ='todo-list'>
            <h1>To-Do List</h1>
            <div>
                <input
                type = "text"
                placeholder = "enter your task"
                value = {newTask}
                onChange = {handleChange}
                    
                    />
                <button className='addbuttons' onClick={addtask}>Add Task</button>

            </div>
            <ol>
                {tasks.map((task, index) => 
                   <li key={index}>
                    <span className='text' >{task}</span>
                    <button className='deletebuttons' onClick={() => deletetask(index)}>Delete</button>
                    <button className='upbuttons' onClick={() => movetaskup(index)}>UP</button>
                    <button className='downbuttons' onClick={() => movetaskdown(index)}>DOWN</button>
                   </li>
                )}
            </ol>
        
        </div>

    );

}
export default TodoList;