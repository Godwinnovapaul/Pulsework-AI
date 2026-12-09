import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    logger.info("all students fetched successfully");
    res.status(200).json(students);
  } catch (err) {
    logger.error("Error fetching students", { error: err.message });
    res.status(500).json({ message: err.message });
  }
};

export const addStudent = async (req, res) => {
  try {
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";
    const imagePublicId = "";
    const hashedPassword = req.body.password
      ? await bcrypt.hash(req.body.password, 10)
      : "";

    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      password: hashedPassword,
      imageUrl: imageUrl,
      imagePublicId: imagePublicId,
      
    });
    logger.info("student added successfully",{
      studentId: student._id,
    });
    if (!student) {
      return res.status(400).json({
        message: "Failed to create student",
      });
    } else {
      return res.status(201).json({
        message: "Student created successfully",
        student,
      });
    }
  } catch (err) {
    logger.error("Error adding student", { error: err.message });
    res.status(500).json({ message: err.message });
  }
};

export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        message: "student not found",
      });
    }
    res.status(200).json(student);
  } catch (err) {
    logger.error("Error fetching student", { error: err.message });
    res.status(500).json({ message: err.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) {
      return res.status(404).json({
        message: "student not found",
      });
    }
    logger.info("student updated successfully", {
      studentId: student._id,
    });
    res.status(200).json(student);
  } catch (err) {
    logger.error("Error updating student", { error: err.message });
    res.status(400).json({ message: err.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({
        message: "student not found",
      });
    }
    logger.info("student deleted successfully", {
      studentId: student._id,
    });
    res.status(200).json({
      message: "student deleted successfully",
    });
  } catch (err) {
    logger.error("Error deleting student", { error: err.message });
    res.status(500).json({ message: err.message });
  }
};

export const registerStudent = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      password: hashedPassword,
      role: req.body.role === "admin" ? "admin" : "student",
    });
    logger.info("student registered successfully", {
      studentId: student._id,
    });
    res.status(201).json({
      message: "Student registered successfully",
      student,
    });
  } catch (error) {
    logger.error("Error registering student", { error: error.message });
    res.status(500).json({ message: error.message });
  }
};

export const loginStudent = async (req, res) => {
  try {
    const student = await Student.findOne({
      email: req.body.email,
    }).select("+password");

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    const isMatch = await bcrypt.compare(req.body.password, student.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }
    logger.info("student logged in successfully", {
      studentId: student._id,
      email: student.email,
    });

    const token = jwt.sign(
      { id: student._id, name: student.name,role:student.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      message: "Login successful",
      token,
      role: student.role,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        role: student.role,
      },
    });
  } catch (error) {
    logger.error("Error logging in student", { error: error.message });
    console.log("Login error:", error.message);
    res.status(500).json({ message: error.message || "Login failed" });
  }
};

export const getProfile = async (req, res) => {
  try{
    const student = await Student.findById(req.user.id).select("-password");
    res.json({
      success:true,
      student
    });
  }catch(error){
    res.status(500).json({
      message:error.message
    });
  }
};
