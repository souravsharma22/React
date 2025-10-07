import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function TodoList(){
    // let [todos, setTodos] = useState([{task:"Sample Task",id : uuidv4() }]);
    let [todos, setTodos] = useState([{task:"Sample Task",id : uuidv4() , isdone : false }]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask =() =>{
        // console.log("Adding a new task");
        setTodos((prevtodos)=>{
            return [...prevtodos,{task:newTodo, id:uuidv4(), isdone:false}]
        });
        setNewTodo("");
    }
    let updateTodoValue =(event)=>{
        // console.log(event.target.value);
        setNewTodo(event.target.value)
    }

    //deleteing a task
    let deleteTask = (id) =>{
        // console.log("deleting the task", id);
        setTodos((prevtodos)=> {return todos.filter((prevtodo) =>prevtodo.id != id)})
        // console.log(copyTodo)
    }
    //updating everything 

    let upperCaseAll =()=>{
        setTodos(
            (prevtodos)=>(
                prevtodos.map((todo)=>{
                    return {
                        ...todo, task: todo.task.toUpperCase()
                    }
                })
            )
        )
    }

    //changing in particular elements
    let upperCaseOne =(id)=>{
        setTodos(
            (prevtodos)=>(
                prevtodos.map((todo)=>{

                    if(todo.id === id){
                        return {
                        ...todo, task: todo.task.toUpperCase()
                    }
                    }else
                    {
                        return todo;
                    }
                })
            )
        )
    }
    //marking a single take to be done
    let markdone=(id)=>{
        setTodos(
            (prevtodos)=> (
                prevtodos.map((todo)=>{
                    if(todo.id === id){
                        return {
                            ...todo, 
                            isdone : !todo.isdone
                        }
                       
                    } else{
                            return todo
                        }
                })
            )

        )
    }

    return (
        <div>
            <input placeholder="add a task" value={newTodo} onChange={updateTodoValue} />
            <br />
            <button onClick={addNewTask}> Add Task</button>
            <br /><br /><br />
            <hr />
            <h4>Tasks to do</h4>
            <ul>
                {
                    todos.map((todo)=>(
                        
                        <li key={todo.id} >
                            { todo.isdone ? <span style={{textDecoration:'line-through'}}>{todo.task}</span>:<span >{todo.task}</span> }
                            
                            &nbsp;
                            &nbsp;
                            &nbsp;
                            <button onClick={()=>{deleteTask(todo.id)}}>delete</button>
                            <button onClick={()=>{upperCaseOne(todo.id)}}>make uppercase</button>
                            <button onClick={()=>{markdone(todo.id)}}>{todo.isdone? "Mark Undone" :"Mark done" }</button>

                        </li>
                    ))
                }
            </ul>

            <button onClick={upperCaseAll}>Capitalize all</button>
        </div>
    )
}