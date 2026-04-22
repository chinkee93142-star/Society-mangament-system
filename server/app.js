import express from 'express';



const app =express();
app.get('/health',(req,res)=>{
    res.send("server health ok")
})



app.listen(3000, ()=>{

    console.log('Server is running')
})