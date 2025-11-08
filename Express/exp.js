var express = require('express');
var app = express();
app.get('/', function(req, res){
res.send("i am Asma!");
});
app.listen(3000);
