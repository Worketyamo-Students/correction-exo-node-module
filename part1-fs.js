const fs = require("fs").promises
const path = require("path")

const usersJson = path.join(__dirname,"data","users.json");

async function readUsers() {
    try {
        const users = await fs.readFile(usersJson,"utf-8");
        const usersParse = JSON.parse(users);
        return usersParse;
    } catch (error) {
        console.log(error);
    } 
}

async function addUsers(user) {

    try {        
        const ListeUsers = await readUsers();
    
        const idAuto = ListeUsers.length === 0? 1 : Math.max(...ListeUsers.map(u => u.id)) +1;
    
        const newUser = {
            id : idAuto,
            ...user
        }
    
        ListeUsers.push(newUser)
    
        await fs.writeFile(usersJson, JSON.stringify(ListeUsers,null,2), 'utf-8')

        console.log("Utilisateur ajouté avec succès!");
        
    } catch (error) {
        console.log(error);   
    }
  
}

async function main() {
    await addUsers({name:"Fatima",role:"danseuse"});
    const user = await readUsers();
    console.log("Liste des utilisateurs:\n",user);
      
}

main()