import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, deleteTodo, editTodo, completeTodo } from './redux/todoReducer.js';

function App() {
  const todos = useSelector(state => state.todos.list);
  const dispatch = useDispatch();
  const [newTodo, setNewTodo] = useState("");
  const [edit, setEdit] = useState({ mode: false, todo: null });
  const [toggle, setToggle] = useState({})
  const [error,setError] = useState("")
  const counter = useSelector(state => state.todos.counter);

// onsubmit form ,the function handleSubmit triggered 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTodo == "") {
      setError("you have not enter anything, try again")
      return  
    }
    edit.mode ? dispatch(editTodo({ id: edit.todo.id, content: newTodo })) : dispatch(addTodo(newTodo));
    setNewTodo("");
    setEdit({ mode: false, todo: null})
  };

  const handleEdit = (todo) => {
    setEdit({ mode: true, todo: todo });
    setNewTodo(todo.content);
  }

  const handleToggle = (id) => {
    dispatch(completeTodo(id));
    const newToggleState = {...toggle};
    newToggleState[id] = !newToggleState[id];
    setToggle(newToggleState)
  }
  
  return (
    <div className="App">
      <header className="App-header">
        <h1>To do List</h1>
        <h2>{error}</h2>
        <form onSubmit={handleSubmit}>
          <input
            placeholder='Enter a Todo'
            style={{
              width: 350,
              padding: 10,
              borderRadius: 20,
              border: "none",
              fontSize: 20,
            }}
            onChange={(e) => setNewTodo(e.target.value)}
            value={newTodo}
            type='text'
          />
          {edit.mode ? <button type='submit' >Updated</button> : <button type='submit' >Go</button>}

        </form>

        <ul className='allTodos'>
          <h1>TotalTodos:{counter}</h1>
          {/*generate todo for each value in the state using map method*/}
          {todos.map(todo => (
            <li key={todo.id} className={todo.completed ? 'completed' : ''}>
              <span className='todoText'>{todo.content}</span>

              <button
                style={{
                  borderRadius: 25,
                  padding: 10,
                  border: "1px solid white",
                  color: "white",
                  backgroundColor: "orange",
                }}
                onClick={() => dispatch(deleteTodo(todo.id))}
              >
                Delete
              </button>
              <button
                style={{
                  borderRadius: 25,
                  padding: 10,
                  border: "1px solid white",
                  color: "white",
                  backgroundColor: "orange",
                }}
                onClick={() => handleEdit(todo)}
              >
                Edit
              </button>
              <button
                style={{
                  borderRadius: 25,
                  padding: 10,
                  border: "1px solid white",
                  color: toggle[todo.id]? 'green' : '',
                  backgroundColor: "orange",
                }}
                onClick={() => handleToggle(todo.id)}
              >
                {toggle[todo.id]? 'Mark Completed' : 'Not Yet Completed'}
              </button>
            </li>
          ))}
        </ul>
      </header>

    </div>
  );
}

export default App;

