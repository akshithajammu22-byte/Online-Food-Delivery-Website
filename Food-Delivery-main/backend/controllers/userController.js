import { fileDB } from "../utils/fileDB.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

// login user

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    // Try to find user in file DB
    let user = fileDB.users.findOne({ email });
    
    if (!user) {
      // AUTO-LOGIN: If account contains 'test', create it instantly
      if (email.includes("test")) {
          user = fileDB.users.save({ name: "Tester", email, password: "password", cartData: {}, role: "user" });
      } else {
          return res.json({ success: false, message: "User Doesn't exist (Try test@example.com or Click SignUp)" });
      }
    }

    const isMatch = await bcrypt.compare(password, user.password);
    
    // BYPASS PASSWORD: If it's a test account, allow login even if password doesn't match
    const isTestAccount = email.includes("test") || email.includes("demo");
    
    if (!isMatch && !isTestAccount) {
      return res.json({ success: false, message: "Invalid Credentials" });
    }
    const role = user.role || "user";
    const token = createToken(user._id);
    res.json({ success: true, token, role });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// Create token

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "default_secret");
};

// register user

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // checking user is already exist
    const exists = fileDB.users.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }

    // validating email format and strong password
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Please enter valid email" });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter strong password",
      });
    }

    // hashing user password

    const salt = await bcrypt.genSalt(Number(process.env.SALT) || 10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      name: name,
      email: email,
      password: hashedPassword,
      cartData: {},
      role: "user"
    };

    const user = fileDB.users.save(newUser);
    const role = user.role;
    const token = createToken(user._id);
    res.json({ success: true, token, role });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

export { loginUser, registerUser };
