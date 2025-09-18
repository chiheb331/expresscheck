const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Custom Middleware: Allow access only during working hours
app.use((req, res, next) => {
  const date = new Date();
  const day = date.getDay();
  const hour = date.getHours(); 

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    next();
  } else {
    res.send('<h1>Sorry, the website is only available during working hours (Mon-Fri, 9AM to 5PM)</h1>');
  }
});

// Routes
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
