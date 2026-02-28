require ('dotenv') .config();

const express = require('express');
const logger = require('./logger');

const app = express(); 

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.send('My week 2 API!');
});


app.get('/hello', (req, res) => {
    res.send('hello, world!');
});

app.get('/user/:id', (req, res) => {
   const { id } = req.params; 

     res.send(`user ${id} profile`);
});



app.post("/user", (req, res) => {
    console.log('Body:', req.body);
    const { email, name} = req.body;

if(!email || !name) {
    return res.status(400).send('Email and Name are required');
}

    res.send(`Hello, ${name}`);
});

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`) ;
});