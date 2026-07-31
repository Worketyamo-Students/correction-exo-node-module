const path = require("path")
const filepath = path.join("data","users.json")

const userJson = path.resolve(filepath)
console.log("Chemin absolu: ",userJson);

const extname = path.extname(userJson)
const filenam = path.basename(userJson, extname)
console.log("nom du fichier: ",filenam);

const repertoire = path.dirname(userJson)
console.log("repertoire parent: ",repertoire);

const ext = path.extname(userJson)
console.log("extension: ",ext);

const newpath = path.join(__dirname,"backup","users.json")
console.log("nouveau chemin: ",newpath);

console.log("dirname : "+__dirname+"\nprocess : "+process.cwd());
