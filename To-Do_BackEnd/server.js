// // imporint express
// const express = require('express');
// //created an object 'app' to the express 
// const app = express();

// app.get('/',(req,res)=>{
//     res.send("Commmon sancoder, now you are started learning MERN")
// });

// const port = 3000;
// app.listen(port,()=>{
//     console.log("Now the server is listening on the given port number: "+port)
// });


const express = require('express');
const app = express();
const mongoose = require('mongoose')
app.use(express.json());

// let todos = [];
// connecting to mongo db
mongoose.connect('mongodb://localhost:27017/mern-app')
.then(()=>{
    console.log("DB connected successfully");
})
.catch((err)=>{
    console.log(err);
})


const todoSchema = new mongoose.Schema({
    title: {
        required: true,
        type: String
    },
    description: String
})

const todoModel = mongoose.model("Todo",todoSchema);


app.post(('/todos'), async (req,res)=>{
    const {title,description} = req.body;
    try{
        const newTodo = new todoModel({title,description})
        await newTodo.save();
        res.status(201).json(newTodo);
    }catch(error){
        console.log(error);
        res.status(500).json({message: error.message});
    }
    // newTodo = {
    //     id: todos.length+1,
    //     title,
    //     description
    // }
    // todos.push(newTodo);
    // console.log(todos);
    
})

// updating todo item
app.put("/todos/:id", async (req,res) => {
    try{
        const {title,description} = req.body;
        const id  = req.params.id;
        const updateTodo = await todoModel.findByIdAndUpdate(
            id,
            { title,description },
            { new:true}
        )   

        if(!updateTodo){
            return res.status(404).json({ message: "Todo item not found"})
        }

        return res.json(updateTodo);
    }catch(error){
        console.log(error)
        res.status(500).json({message: error.message});
    }
    
})

app.delete("/todos/:id", async (req,res)=>{
    try{
        const id = req.params.id;
        await todoModel.findByIdAndDelete(id);
        res.status(204).end();
    } catch(error){
        console.log(error);
        res.status(500).json({message:error.message});
    }
})
app.get(('/todos'),(req,res)=>{
    console.log("Got a request");
    res.json(todos);
})

const port = 3000;
app.listen(port,()=>{
    console.log("Server is listening at the port number: "+port);
});