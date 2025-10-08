const fs = require ('fs');
const path = require('path');

//criar pasta
fs.mkdir(path.join(__dirname,"test"),{},(err) =>{
    if (err) {
        console.error("erro ao criar a pasta:")
    } else {
        console.log("pasta criada com sucesso!")
    }
});
