const http = require("http")
const path = require("path")
const fs = require("fs").promises

const Port = 3000

async function routes(codeStatut,chemin,text,res) {
    try {
        const fichier = await fs.readFile(chemin,'utf-8');
        res.writeHead(codeStatut,{"content-type":text});
        return res.end(fichier);
    } catch (error) {
        console.log(error);
        
    }
}

const server = http.createServer(async (req, res)=>{

        switch (req.url) {
            case "/":
                const htmlpath = path.join(__dirname,"public","index.html")
                await routes(200,htmlpath,"text/html",res)
                console.log("GET /");
                break;

            case "/style.css":
                const csspath = path.join(__dirname,"public","style.css")
                await routes(200,csspath,"text/css",res)
                console.log("GET /style.css");    
                break;

            case "/api/users":
                const userspath = path.join(__dirname,"data","users.json")
                await routes(200,userspath,"application/json",res)
                console.log("GET /api/users");
                
            break;
        
            default:
                res.writeHead(404,{"content-type":"text/html;charset-utf-8"})
                res.end("<h1>not found<h1/>")
                console.log("GET /inconnu");     
            break;
        }
})

server.listen(Port,()=>{
    console.log("Le serveur tourne sur http://localhost:"+Port);
})