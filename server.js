const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/User");
const Post = require("./models/Post");
const Comment = require("./models/Comment");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/socialmedia");

app.get("/", (req,res)=>{
    res.send("Server Running");
});
app.post("/register", async(req,res)=>{
    const user = new User(req.body);
    await user.save();
    res.json(user);
});
app.post("/post", async(req,res)=>{
    const post = new Post(req.body);
    await post.save();
    res.json(post);
});
app.get("/posts", async(req,res)=>{
    const posts = await Post.find();
    res.json(posts);
});
app.put("/like/:id", async(req,res)=>{
    const post = await Post.findById(req.params.id);
    post.likes.push(req.body.username);
    await post.save();
    res.json(post);
});
app.post("/comment", async(req,res)=>{
    const comment = new Comment(req.body);
    await comment.save();
    res.json(comment);
});
app.put("/follow/:id", async(req,res)=>{
    const user = await User.findById(req.params.id);
    user.followers.push(req.body.username);
    await user.save();
    res.json(user);
});
app.get("/user/:username", async (req, res) => {
    const user = await User.findOne({
        username: req.params.username
    });
    res.json(user);
});
app.get("/addusers", async (req, res) => {

    await User.create({
        username: "ravi",
        email: "ravi@gmail.com",
        password: "123",
        followers: [],
        following: []
    });

    await User.create({
        username: "priya",
        email: "priya@gmail.com",
        password: "123",
        followers: [],
        following: []
    });

    await User.create({
        username: "arun",
        email: "arun@gmail.com",
        password: "123",
        followers: [],
        following: []
    });

    res.send("Users Added");
});
app.listen(5000,()=>{
    console.log("Server Running on Port 5000");
});
