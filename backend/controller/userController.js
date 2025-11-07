const { UserModel } = require("../model/userModel");
const bcrypt = require("bcrypt");


const register = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new UserModel({
            username,
            email,
            password: hashedPassword
        });
        await user.save();
        console.log("User registered successfully");

        res.status(201).json({ message: "User created successfully" });
    } catch (e) {
        console.log(e);
        return res.status(500).json({ message: "Error registering user" });
        
    }
};

const login = async (req,res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }
    try{
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        console.log("User Logged In");
        return res.status(200).json({ message: "User logged in successfully" });
    } catch (e) {
        return res.status(500).json({ message: "Error logging in user" });
    }
};

module.exports = { login, register };