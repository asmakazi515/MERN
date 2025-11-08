// Creates a zero-filled Buffer of length 10
const buf1 = Buffer.alloc(10);
console.log(buf1); // Output: <Buffer 00 00 00 00 00 00 00 00 00 00>

// Creates a Buffer from a string using UTF-8 encoding
const buf2 = Buffer.from('Hello Node.js', 'utf8');
console.log(buf2); // Output: <Buffer 48 65 6c 6c 6f 20 4e 6f 64 65 2e 6a 73>

// Converts the Buffer back to a string
console.log(buf2.toString('utf8')); // Output: Hello Node.js