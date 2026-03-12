const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use('/src', express.static(path.join(__dirname, 'public/src')));
app.use('/assets', express.static(path.join(__dirname, 'public/assets')));

// Home route (Dashboard)
app.get('/', (req, res) => {
    res.render('index');
});

// Inventory route
app.get('/inventory', (req, res) => {
    res.render('inventory');
});

// Category route
app.get('/category', (req, res) => {
    res.render('category');
});

// Forecast route
app.get('/forecast', (req, res) => {
    res.render('forecast');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
