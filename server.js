import express from "express";
import userRoutes from "./src/routes/user.routes.js";
import profileRouter from "./src/routes/profile.routes.js"
import postRouter from "./src/routes/post.routes.js"

const app = express();

app.use(express.json());

app.use("/users", userRoutes);
app.use("/profile", profileRouter)
app.use("/post", postRouter)

app.get("/", (req, res) => {
    res.send("WELCOME TO PRISMA SERVER");
});

const PORT = 7000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});