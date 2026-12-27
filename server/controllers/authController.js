import UserModel from "../models/userModel.js";
import { generateToken } from "../utils/token.js";


// The same options must be used to set and to clear the cookie,
// otherwise the browser can ignore the clear request.
const cookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
  };
};

export const googleAuth = async (req, res) => {
  try {
    const { name, email } = req.body;

    console.log("Auth request body:", { name, email });

    if (!email || email.trim() === "") {
      return res.status(400).json({ message: "Email is required" });
    }

    let user = await UserModel.findOne({ email });

    // ✅ Create new user
    if (!user) {
      user = await UserModel.create({
        name: name || "User",
        email,
        credits: 200,
        isCreditAvailable: true,
      });
      console.log("New user created:", user._id);
    } else {
      console.log("Existing user found:", user._id);
    }

    // ✅ Fix legacy users
    if (!user.credits || user.credits < 200) {
      user.credits = 200;
      user.isCreditAvailable = true;
      await user.save();
    }

    const token = await generateToken(user._id);

    res.cookie("token", token, {
      ...cookieOptions(),
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    console.log("Auth successful, token set for user:", user._id);
    return res.status(200).json({ user });

  } catch (err) {
    console.error("GOOGLE AUTH ERROR:", err);

    return res.status(500).json({
      message: "Error during Google authentication",
      error: err.message,
    });
  }
};

export const logout = async (req, res) => {
    try{
        res.clearCookie("token", cookieOptions());
        return res.status(200).json({message: "Logged out successfully"});
    } catch (error) {
        return res.status(500).json({ message: "Error during logout" });
    }
}
