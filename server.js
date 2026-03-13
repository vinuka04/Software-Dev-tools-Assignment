const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.static('public')); 
app.use(express.urlencoded({ extended: true })); 

let storedName = "";

app.post('/submit-name', (req, res) => {
    storedName = req.body.userName; 
    
    res.redirect('/greeting'); 
});

app.get('/greeting', (req, res) => {
    res.send(`
        <h1>Hello, ${storedName}!</h1>
        <br>
        <a href="/">Go Back</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});