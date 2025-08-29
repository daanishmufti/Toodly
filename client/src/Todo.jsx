import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Todo.css';
import axios from 'axios';

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if(!token)
    {
      navigate("/login");
      return;
    }
    axios.get('http://localhost:4000/todos', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(response => {
      setTodos(response.data);
    })
    .catch(err => {
      if(err.response && err.response.status === 401) {
        localStorage.removeItem("jwt");
        navigate("/login");
      }
    });
  }, [navigate]);


  const addTodo = async () => {
    const token = localStorage.getItem("jwt");
    if(input.trim() && token)
    {
      try {
        const res = await axios.post('http://localhost:4000/todos',
          { text: input },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTodos([...todos, res.data]);
        setInput('');
      } catch (err) {
        alert('Failed to add todo');
      }
    }
  };

  const deleteTodo = async (id) => {
    const token = localStorage.getItem("jwt");
    try {
      await axios.delete(`http://localhost:4000/todos/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
      alert('Failed to delete todo');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    window.location.href = "/login";
  };

  return (
    <div className='todo-container'>
      <h2 className='todo-heading'>To Do List</h2>
      <div>
        <input
          className='todo-input'
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder='Add a new task'
        />
        <button className='todo-add' onClick={addTodo}>Add</button>
      </div>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button className='todo-del' onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <button className='todo-logout' onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Todo;