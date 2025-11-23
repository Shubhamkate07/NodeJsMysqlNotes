const cluster = require('cluster');
const os = require('os');
const express = require('express');

if (cluster.isMaster) {
  console.log(`Master process started. PID: ${process.pid}`);

  const numCPUs = os.cpus().length;
  console.log(`Creating ${numCPUs} workers...\n`);

  // Create workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // If any worker dies → restart
  cluster.on('exit', (worker) => {
    console.log(`Worker ${worker.process.pid} died. Starting a new worker...`);
    cluster.fork();
  });

} else {
  // Worker processes run the HTTP server
  const app = express();

  app.get('/', (req, res) => {
    res.send(`Worker ${process.pid} handled the request`);
  });

  app.listen(3000, () => {
    console.log(`Worker ${process.pid} started on port 3000`);
  });
}
