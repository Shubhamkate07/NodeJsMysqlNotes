const url = require('url');

const myUrlD = 'https://example.com/products/shoes?category=sports&size=10#reviews';

const myUrl = url.parse(myUrlD, true);  // Pass `true` to parse query string into object

console.log('Full URL:', myUrl.href);
console.log('Path:', myUrl.pathname);
console.log('Query:', myUrl.query);
console.log('Hash:', myUrl.hash);

// Accessing individual query parameters
console.log('Category:', myUrl.query.category);
console.log('Size:', myUrl.query.size);
