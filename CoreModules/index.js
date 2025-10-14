// fs module

const fs= require('fs');

const express = require('express');
const app=express();


app.get('/',(req,res)=>{
    const time= new Date();
    fs.appendFile('log.txt',`${time} with req${req.url}`,(err)=>{
if (err) throw err;
console.log("log saved");

    })
    res.send("home page")
})
app.get('/about',(req,res)=>{
    const time= new Date();
    fs.writeFile('log.txt',`${time} with req${req.url}`,(err)=>{
if (err) throw err;
console.log("log saved");

    })
    res.send("about page")
});
app.get('/get-data',(req,res)=>{
    fs.readFile('log.txt','utf-8',(err,data)=>{
        if(err) throw err
        console.log("data from log.txt is", data);
        
    })
})

// fs.unlink('log.txt', (err) => {
//     if (err) throw err;
//     console.log('File deleted!');
// });

// fs.rename('log.txt','userdetail.txt',(err)=>{
//     if(err){
//         console.log(err);
        
//     }
//     console.log('file remaned');
    
// })

// fs.mkdir('D:/Node_0_1/ModulesImpExpo/newFolder',{recursive:true},(err)=>{
//     if(err) throw err
//     console.log('folder created');
    
// })


// fs.rmdir('D:/Node_0_1/ModulesImpExpo/newFolder',(err)=>{
//     if(err) throw err
//     console.log('folder deleted');
    
// })
app.listen(3000,()=>{
    console.log("server running on port 3000");
});

