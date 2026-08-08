const express = require('express');

const app= express();
app.get("/", (req,res)=>{
    res.send("HELLO ");

})
const port = 8000;

app.listen(port,()=> {
    console.log(`App is run on port ${port}`);
    
});




 
