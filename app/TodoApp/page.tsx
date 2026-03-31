'use client';
import React, { useState, useEffect } from 'react';

const Todo = () => {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');

    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState('');

    //AddTask

    const addTask = (() => {
        const newTodo = { id: Date.now(), text: input, completed: false }
        setTodos([...todos, newTodo])
        setInput('');
    })

    //Edit task
    const updateTask = ((idUpdate) => {
        const updatedTodo = (todos.map((item) => {
            if (todos.id === idUpdate) {
                return { ...todos, text: editText }
            }
            return item;
        }))
        setTodos(updatedTodo)
        setEditText('');
        setEditId(null)
    })


    //Delete task
    const deleteTask = ((id) => {
        todos.filter((todo) => setTodos(todo.id !== id))
    })

    console.log('todos', todos)

    return (
        <>
            <div>
                <input value={input} onChange={(e) => setInput(e.target.value)} className='border-2' />
                <button onClick={addTask}>Add Task</button>
                <div>
                    {/* {todos.map((item, id) =>
                    <>
                        <p key={id}>{item.text}</p>
                        <button onClick={() => deleteTask(id)}>Delete</button>
                    </>
                )} */}
                </div>
                <div>
                    {todos.map((item, id) =>
                        <li key={id}>
                            {
                                editId === item.id ?
                                    <div>
                                        <input value={editText} onChange={(e) => setEditText(e.target.value)} />
                                        <button onClick={()=>updateTask(item.id)}></button>
                                         <button onClick={()=>delete(item.id)}></button>
                                    </div>
                                    :
                                    <div>
                                      
                                    </div>
                            }
                        </li>

                    )}
                </div>


            </div>
        </>
    )
}

export default Todo;