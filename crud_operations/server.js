const express=require("express");
const mongoose=require("mongoose");
const User=require("./models/User");
const cors= require ("cors");


const app=express();
app.use(express.json());
app.use(cors());

//connecting to the database
mongoose.connect("mongodb://localhost:27017/CrudDb")
.then(()=>console.log("mongodb connected"))
.catch(err=>console.log(err));

//creating the user

app.post("/users", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = await User.create({ name, email, password });

    res.status(201).json({
      message: "User created",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

//read

app.get("/users",async(req,res)=>{
    const users=await User.find();
    res.json(users);
});




//updation of user

app.put("/users/:id", async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json({
        message: "User updated",
        user
    });
});

// DELETE USER

app.delete("/users/:id", async (req, res) => {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted" });
});



app.listen(3000, () => {
    console.log("Server running on port 3000");
});





