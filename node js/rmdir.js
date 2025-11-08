const fs = require('fs');

fs.rmdir('D:/node js/example', (err) => {
    if (err) {
        console.error('Error removing folder:', err);
    } else {
        console.log('Folder removed successfully!');
    }
});