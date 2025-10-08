const {person} = require("./Person");

require("./modules/path");
require("./modules/fs");

const person = new Person("Petros");

console.log(person.saymyname());