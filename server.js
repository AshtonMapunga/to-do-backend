const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');



const taskRouter = require('./router/taskRoutes'); 


const url = "mongodb+srv://sebatech2024:xcGRZSYqgiLbwbO0@escholar.f51th.mongodb.net/mini_workboard";
const app = express();

// MongoDB Connection
mongoose.connect(url)
    .then(() => {
        console.log('The MongoDB has connected successfully');
    })
    .catch(err => {
        console.error('Error connecting to MongoDB:', err);
    });

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

app.use('/task', taskRouter);













const Port = 4071;
app.listen(Port, () => {
    console.log("The server is running well at port:", Port);
});
