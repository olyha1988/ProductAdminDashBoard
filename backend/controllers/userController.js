const User = require("../models/User");

// =======================
// GET ALL USERS
// =======================

exports.getUsers = async (req, res) => {

    try {

        const users =
            await User.find()
                .select("-password")
                .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: users.length,
            users
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// =======================
// GET SINGLE USER
// =======================

exports.getUser = async (req, res) => {

    try {

        const user =
            await User.findById(req.params.id)
                .select("-password");

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// =======================
// CREATE USER
// =======================

exports.createUser = async (req, res) => {

    try {

        const {
            name,
            email,
            password,
            status
        } = req.body;

        const exists =
            await User.findOne({ email });

        if (exists) {

            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });

        }

        // ✅ HANDLE IMAGE
        const profileImage =
            req.file
                ? `/uploads/${req.file.filename}`
                : "";

        const user =
            await User.create({
                name,
                email,
                password,
                status,
                profileImage
            });

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// =======================
// UPDATE USER
// =======================

exports.updateUser = async (req, res) => {

    try {

        const {
            name,
            email,
            status
        } = req.body;

        const user =
            await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        user.name =
            name || user.name;

        user.email =
            email || user.email;

        user.status =
            status || user.status;

        // ✅ HANDLE IMAGE UPDATE
        if (req.file) {

            user.profileImage =
                `/uploads/${req.file.filename}`;

        }

        await user.save();

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            user
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// =======================
// DELETE USER
// =======================

exports.deleteUser = async (req, res) => {

    try {

        const user =
            await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        await user.deleteOne();

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};