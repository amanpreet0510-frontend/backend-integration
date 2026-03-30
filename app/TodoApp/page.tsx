'use client';
import React, { useState, useEffect } from 'react';

const Todo = () => {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');

    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState('');

    //AddTask

    const addTask = (() => {
        const newTodo = {id:Date.now(), text: input, completed: false }
        setTodos([...todos, newTodo])
        setInput('');
    })

    //Edit task
    // const updateTask = (() => {
    //     const updatedTodo = (todos.map((id) => {
    //         if (todos.id === id) {
    //             setTodos([...todos, text: editText])
    //             return todos;
    //         }))
    //     setEditText(null);
    //     setInput('')
    // })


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
                {todos.map((item, id) =>
                    <>
                        <p key={id}>{item.text}</p>
                        <button onClick={() => deleteTask(id)}>Delete</button>
                    </>
                )}

            </div>
        </>
    )
}

export default Todo;