const crypto = require('crypto');


const hashedPass = crypto
  .createHash('sha256')
  .update('hello shubham')
  .digest('hex');

console.log(hashedPass); // 🟢 Outputs SHA-256 hash




