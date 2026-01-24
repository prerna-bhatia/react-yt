/*ress = require("express");
const app = express();

app.use(express.json()); 


let users = [];


//creating users
app.post("/users", (req, res) => {
    const { name, email, password } = req.body;

    const user = {
        id: users?.length+1,
        name,
        email,
        password
    };

    users.push(user);
    

    res.status(201).json({
        message: "User created",
        user
    });
});

//reading users
app.get("/users", (req, res) => {
    res.json(users);
});

//updating users
app.put("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const {email, password } = req.body;

    const user = users.find(function(u){
        return u.id==id;
    });

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    if (email!=undefined){ 
        user.email = email;

    }
    if (password!=undefined){
        user.password = password;

    }

    res.json({
        message: "User updated",
        user
    });
});


//deleting users
app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(function(u){
        return u.id==id;
    });

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    // users = users.filter(function(u){
    //     return u.id != id;
    // });
    users.splice(index, 1);
    console.log(users)
    res.json({ message: "User deleted" });
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});*/
