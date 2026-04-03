const express = require('express');
const  mongoose = require('mongoose');
const cors = require('cors');
const app = express();

// middlewares
app.use(cors());
app.use(express.json());
//database connection

mongoose.connect('mongodb://localhost:27017/companies')
.then(()=>console.log('database connected'))
.catch(err=>console.log(err))
//models+schema

const CompanySchema=new mongoose.Schema({
    companyname:{
        type:String,
        required:true
    },
   
    role:{
        type:String,
        required:true

    },
    description:{
        type:String,
        required:true
    },
    status:{
        type:String,
        required:true
    }

 
})
const Company = mongoose.model('Company',CompanySchema);

// company routes
//get all company routes
app.get('/companies', async (req, res) => {
  try {
    const companies = await Company.find();
    res.json(companies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});//post all routes
 app.post('/companies',async(req,res)=>{
    try{
        const{ companyname, role, description, status}=req.body
        if(!companyname || !role ||!description||!status){
            res.status(400).json({message:'all the mentioned fields required' })
        }
        const newCompany= new Company({ companyname, role, description, status})
        await newCompany.save()
        res.json(newCompany);
    }catch(err){
        res.status(500).json({error:err})
    }
 })
 app.delete('/companies/:id',async(req,res)=>{
    try{
        const {id}=req.params.id;
        await Company.findByIdAndDelete(id);
        res.json({message:'deleted'});


    }catch(err){
        res.status(500).json({ error:err});
    }
 })
 
//candidate schema
const CandidateSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }

})
const Candidate=mongoose.model('Candidate',CandidateSchema);

//candidate routes
 app.post('/candidates',async(req,res)=>{
    try{
        const{ email, password } = req.body;
        if(!email || !password){
            res.status(400).json({message:'all the mentioned fields required' })
        }
        const newCandidate= new Candidate({ email, password })
        await newCandidate.save()
        res.json(newCandidate);
    }catch(err){
        res.status(500).json({error:err})
    }
 })
//candidate should apply 

app.post('/apply/:companyId',async(req,res)=>{
    try{
         const{companyId}=req.params;
         const{email}=req.body;
         const company=await Company.findById(companyId);
         if(!company){
            return res.status(404).json({message:'company not found'})
         }
         res.json({message:`${email} applied for ${company.companyname} successfully`});
    }catch(err){
        res.status(500).json({error:err})
    }
})
//startserver
app.listen(5000,()=>{
    console.log('server is running');
})

