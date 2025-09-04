const express = require('express')
const userRouter = require('./routes/user.routes')
const dotenv = require('dotenv')
const cookieParser = require('cookie-parser') 
const app = express()
dotenv.config();
const connectToDB = require('./config/db')
connectToDB();
const indexRouter = require('./routes/index.routes')

app.set('view engine', 'ejs');
app.use(cookieParser());
// Middleware to parse urlencoded form data
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const fileRouter = require('./routes/file.routes'); // Add file.routes.js
app.use('/uploads', express.static('uploads')); // Serve uploaded files statically

app.use('/', indexRouter);
app.use('/user', userRouter)
app.use('/files', fileRouter); // Ensure all middleware is in place

app.listen(3000, () => {
  console.log('Server is running on port 3000')
})
