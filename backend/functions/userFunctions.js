import userModel from "../schema/userSchema.js";
import bcrypt from "bcrypt";

//User Create
export const userCreate = async (req, res) => {
  try {
    //const password = req.body.password;
    const { password, confirmpassword } = req.body;
    const encrypted = await bcrypt.hash(password, 3);
    if (password == confirmpassword) {
      await userModel.create({ ...req.body, password: encrypted });
      res.status(201).json({ message: "User created successfully", success: true });
    } else {
      res.status(400).json({ message: "Password's didn't match", success: true });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//User Get
export const getUser = async (req, res) => {
  try {
    const fetchData = await userModel.find({ role: { $ne: "Admin" } });
    res.status(200).json({ data: fetchData, success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//User Get By Id
export const getUserById = async (req, res) => {
  try {
    const fetchData = await userModel.findById(req.userId);
    res.status(200).json({ data: fetchData, success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//User Update
export const userUpdate = async (req, res) => {
  try {
    await userModel.findByIdAndUpdate(req.userId, req.body);
    res.status(200).json({ message: "User updated successfully", success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//User Delete
export const userDelete = async (req, res) => {
  try {
     const id = req.params.id;
    await userModel.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully", success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//get sellers
export const getSellers = async (req, res) => {
  try {
    const fetchData = await userModel.find({ role: "Seller"});
    res.status(200).json({ data: fetchData, success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
