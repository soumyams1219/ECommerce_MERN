import userModel from "../schema/userSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const generateAccessToken = (user) => {
  try {
    const accesstoken = jwt.sign(
      { userId: user._id, userRole: user.role },
      process.env.ACCESS_SECRET,
      { expiresIn: "15m" },
    );
    return accesstoken;
  } catch (error) {
    console.log(error);
  }
};
export const generateRefreshToken = (user) => {
  try {
    const refreshtoken = jwt.sign(
      { userId: user._id, userRole: user.role },
      process.env.REFRESH_SECRET,
      { expiresIn: "15d" },
    );
    return refreshtoken;
  } catch (error) {
    console.log(error);
  }
};
export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userVerify = await userModel.findOne({ email });
    if (userVerify) {
      const verifyPassword = await bcrypt.compare(
        password,
        userVerify.password,
      );
      if (verifyPassword) {
        /*const token = jwt.sign({userId:userVerify._id,userRole:userVerify.role},process.env.SECRET,
          { expiresIn : "15m" },
        );*/
        const accessToken = generateAccessToken(userVerify);
        const refreshToken = generateRefreshToken(userVerify);
        userVerify.refreshToken = refreshToken;
        //userVerify.username = userVerify.username;
        await userVerify.save();

        res
          .cookie("refreshToken", refreshToken)
          .json({
            message: "User Logged In",
            accessToken: accessToken,
            user: {
              id: userVerify._id,
              username: userVerify.username,
              email: userVerify.email,
              role: userVerify.role,
              contact: userVerify.contact,
            },
            success: true,
          });
          
      } else {
        res.json({message:"Login failed,incorrect password"});
      }
    } else {
      res.json({message:"User doesn't exists,Please create an account"});
    }
  } catch (error) {
    console.log(error);
  }
};

//generating access token using refresh token
export const refreshAccessToken = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({ message: "no refresh token provided" });
  }
  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    const user = await userModel.findById(decoded.userId);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    //compare stored refresh token
    if (user.refreshToken !== refreshToken) {
      return res.status(403).json({ message: "Invalid refresh token" });
    }
    //generate new access token
    const newAccessToken = generateAccessToken(user);
    res.json({
      accessToken: newAccessToken,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      success: true,
    });
  } catch (error) {
    console.log("Error refrshing token", error);
    return res
      .status(403)
      .json({ message: "Invalid or expired refresh token" });
  }
};

export const userLogout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (refreshToken) {
      const user = await userModel.findOne({ refreshToken });
      if (user) {
        user.refreshToken = null;
        await user.save();
      }
    }
    res.clearCookie("refreshToken",{});
    res.status(200).json({ message: "Logged out Successfully" });
  } catch (error) {
    console.log("Error logging out user:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
