import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import 'dotenv/config';
import {validate} from './validation.js';
const app=express();
app.use(cors()); app.use(express.json({limit:'16kb'}));
const Task=mongoose.model('Task',new mongoose.Schema({title:{type:String,required:true,trim:true,maxlength:120},completed:{type:Boolean,default:false}},{timestamps:true}));
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
app.get('/api/tasks',wrap(async(req,res)=>res.json(await Task.find().sort({createdAt:-1}))));
app.post('/api/tasks',wrap(async(req,res)=>{const error=validate(req.body);if(error)return res.status(400).json({error});res.status(201).json(await Task.create({title:req.body.title,completed:req.body.completed??false}));}));
app.param('id',(req,res,next,id)=>mongoose.isValidObjectId(id)?next():res.status(400).json({error:'Invalid task ID'}));
app.put('/api/tasks/:id',wrap(async(req,res)=>{const error=validate(req.body);if(error)return res.status(400).json({error});const task=await Task.findByIdAndUpdate(req.params.id,{title:req.body.title.trim(),completed:req.body.completed??false},{new:true,runValidators:true});return task?res.json(task):res.status(404).json({error:'Task not found'});}));
app.delete('/api/tasks/:id',wrap(async(req,res)=>{const task=await Task.findByIdAndDelete(req.params.id);return task?res.status(204).end():res.status(404).json({error:'Task not found'});}));
app.use((req,res)=>res.status(404).json({error:'Route not found'}));
app.use((err,req,res,next)=>{console.error(err.message);res.status(err.status===400?400:500).json({error:err.status===400?'Invalid JSON':'Server error'});});
try {await mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/taskmanager',{serverSelectionTimeoutMS:5000});app.listen(process.env.PORT||5000,()=>console.log('Task API ready'));} catch(err){console.error('Database connection failed:',err.message);process.exit(1);}
