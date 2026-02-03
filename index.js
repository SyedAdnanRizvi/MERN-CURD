const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();
app.use(cors());
app.use(express.json());

const Usermodel = require('./models/User')

mongoose.connect("mongodb://127.0.0.1:27017/curd")

app.post('/user', async(req , res)=>{
 await  Usermodel.create(req.body)
  .then(users => res.json(users))
  .catch(err => res.json(err))
})

app.get("/user", async(req, res) => {
  await Usermodel.find({})
  .then(users => res.json(users))
  .catch(err => res.json(err))
});

app.get("/user/:id", async(req, res) => {
  const id = req.params.id;
  Usermodel.findById({_id: id })
  .then(users => res.json(users))
  .catch(err => res.json(err))
});

app.put('/user/:id', async(req , res) =>{
  const id = req.params.id;
  Usermodel.findByIdAndUpdate({_id: id}, {name : req.body.name , email : req.body.email , age : req.body.age})
    .then(user => res.json(user))
  .catch(err => res.json(err))
})

app.delete('/user/:id', async(req , res)=>{
   const id = req.params.id;
   await Usermodel.findByIdAndDelete({_id: id})
    .then(users => res.json(users))
  .catch(err => res.json(err))
})

app.listen(3001, () => {
  console.log('Server running on port')
});
