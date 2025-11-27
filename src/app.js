const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const sequelize = require('./database');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.engine('.hbs', exphbs.engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views', 'layouts'),
  partialsDir: path.join(__dirname, 'views', 'partials'),
}));
app.set('view engine', '.hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', routes);

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Database connected (PostgreSQL).');
    await sequelize.sync({ force: true });
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

startServer();
