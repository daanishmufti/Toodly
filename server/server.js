const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const fs = require('fs');
const cors = require('cors');
const app = express();

const SECRET = 'daanish500';

app.use(cors({
  origin: 'http://localhost:5174',
  credentials: true
}));
app.use(bodyParser.json());

function readData()
{
    return JSON.parse(fs.readFileSync('db.json', 'utf8'));
}

function writeData(data)
{
    fs.writeFileSync('db.json', JSON.stringify(data, null, 2));
}

app.post('/login', (req, res) => {
    const {email, password} = req.body;
    const data = readData();
    const user = data.users.find(user => user.email === email && user.password === password);
    if(user)
    {
        const token = jwt.sign({email: user.email}, SECRET, {expiresIn: '1h'});
        res.json({token});
    }
    else
    {
        res.status(401).json({message: 'Invalid email or password'});
    }
});

app.post('/signup', (req, res) => {
  const { username, email, password } = req.body;
  const db = readData();
  if(db.users.find(u => u.email === email))
  {
    return res.status(400).json({ error: 'Email already exists' });
  }
  const newUser = {
    id: Date.now(),
    username,
    email,
    password
  };
  db.users.push(newUser);
  writeData(db);
  res.json({ success: true });
});

app.post('/check-email', (req, res) => {
  const { email } = req.body;
  const db = readData();
  const exists = db.users.some(u => u.email === email);
  res.json({ exists });
});

app.get('/todos', (req, res) => {
  const authHeader = req.headers.authorization;
  if(!authHeader) return res.status(401).json({ error: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try
  {
    const decoded = jwt.verify(token, SECRET);
    const db = readData();
    // Filter todos by user email
    const userTodos = db.todos.filter(todo => todo.userEmail === decoded.email);
    res.json(userTodos);
  } catch {
    res.status(403).json({ error: 'Invalid token' });
  }
});

app.post('/todos', (req, res) => {
  const authHeader = req.headers.authorization;
  if(!authHeader) return res.status(401).json({ error: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    const { text } = req.body;
    const db = readData();
    const newTodo = {
      id: Date.now(),
      userEmail: decoded.email,
      text,
      completed: false
    };
    db.todos.push(newTodo);
    writeData(db);
    res.json(newTodo);
  } catch (error) {
    res.status(403).json({ error: 'Invalid token' });
  }
});

app.delete('/todos/:id', (req, res) => {
  const authHeader = req.headers.authorization;
  if(!authHeader) return res.status(401).json({ error: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    const { id } = req.params;
    const db = readData();
    const todoIndex = db.todos.findIndex(todo => 
      todo.id == id && todo.userEmail === decoded.email
    );
    if (todoIndex === -1) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    db.todos.splice(todoIndex, 1);
    writeData(db);
    res.json({ success: true });
  } catch (error) {
    res.status(403).json({ error: 'Invalid token' });
  }
});

app.listen(4000, () => console.log('Server running on port 4000'));