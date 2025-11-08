const fs = require('fs');

fs.stat('D:/node js/example.txt', (err, stats) => {
    if (err) {
        console.error('Error getting file stats:', err);
        return;
    }


    console.log('File size:', stats.size, 'bytes');
    console.log('Is directory:', stats.isDirectory());
    console.log('Last modified:', stats.mtime);
});