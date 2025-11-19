const express = require('express');
const fs = require('fs');
const app = express();


// write stream
// const writeStream = fs.createWriteStream('output.txt');

// // Write data in chunks
// writeStream.write('Hello, World!\n');
// writeStream.write('This is written using streams.\n');
// writeStream.end('Done writing!');

// writeStream.on('finish', () => {
//   console.log('Writing Completed ✅');
// });

// writeStream.on('error', (err) => {
//   console.error('Error:', err);
// });

app.get('/',(req,res)=>{
  res.send('welcome to server')
})



function logMemory() {
  const used = process.memoryUsage();
  console.log(`\n===== MEMORY USAGE =====`);
  console.log(`RSS: ${(used.rss / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Heap Total: ${(used.heapTotal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Heap Used: ${(used.heapUsed / 1024 / 1024).toFixed(2)} MB`);
  console.log(`External: ${(used.external / 1024 / 1024).toFixed(2)} MB`);
}



// Read stream
app.get('/data', (req, res) => {



  // Bad way to Read/download the file from server 

  const serverData = fs.readFileSync('example.txt', 'utf-8');
  res.send(serverData);
  logMemory();

  // Create a fresh stream for each request

//   Note : 👉 highWaterMark sets the maximum size (in bytes or characters) for each data chunk that the stream reads from the file at one time.
  // const readStream = fs.createReadStream('example.txt', { 
  //   encoding: 'utf-8', 
  //   highWaterMark: 6 
  // });

  // // Set headers once
  // res.writeHead(200, { 'Content-Type': 'text/plain' });

  // readStream.on('data', (chunk) => {
  //   console.log('New Chunk Received:\n', chunk);
  //   res.write(chunk); // ✅ Send chunk without ending response
  // });

  // readStream.on('end', () => {
  //   console.log('Reading Completed ✅');
  //   res.end(); // ✅ Close response when finished
  // });

  // readStream.on('error', (err) => {
  //   console.error('Error:', err);
  //   res.status(500).send('Server Error');
  // });
});


// Copy paste large files to other files using streams 

app.get('/copy-paste-file', (req, res) => {

const readFileData = fs.createReadStream('example.txt', {
  encoding: 'utf-8',
  highWaterMark: 2 * 1024   // 64 KB chunks
});
  const writeFileData = fs.createWriteStream('example_output_copy_paste.txt');

  readFileData.on('data', (chunk) => {
    console.log("Incoming data:", chunk);
    writeFileData.write(chunk);
  });

  readFileData.on('end', () => {
    writeFileData.end();   // 🔥 IMPORTANT — close writer
    console.log("File copied successfully!");
    res.send("File copied successfully!");
  });

  readFileData.on('error', (err) => {
    console.error("Read error:", err);
    res.status(500).send("Error reading file");
  });

  writeFileData.on('error', (err) => {
    console.error("Write error:", err);
    res.status(500).send("Error writing file");
  });

});





app.listen(3000, () => {
  console.log('Server running on port 3000');
});
