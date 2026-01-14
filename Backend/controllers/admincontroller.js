import Admin from "../models/adminmodel.js"; // Hubi in .js ay ku jirto
import jwt from 'jsonwebtoken';
import bcrypt from "bcrypt"


// 1. ADMIN REGISTER FUNCTION
export const adminRegister = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Hubi in xogta dhammaan la soo geliyay
        if (!username || !email || !password) {
            return res.status(400).json({ success: false, message: "Fadlan buuxi dhammaan meelaha banaan" });
        }
        // Hubi in Admin-kaas horey u jiray
        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) {
            return res.status(400).json({ success: false, message: "Email-kan horey ayaa loo diiwaangeliyay" });
        }

        // Abuur Admin cusub
        // Fiiro gaar ah: Password-ka schema-da ayaa horey u hash-gareyneysa (pre-save hook)
        const newAdmin = new Admin({
            username,
            email,
            password
        });

        await newAdmin.save();

        res.status(201).json({
            success: true,
            message: "Admin-ka waa la diiwaangeliyay si guul ah",
            admin: {
                id: newAdmin._id,
                username: newAdmin.username,
                email: newAdmin.email
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Cillad ayaa dhacday xilli la diiwaangelinayay admin-ka" });
    }
};

export const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Raadi admin-ka email-kaas leh
        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(401).json({ success: false, message: "Xogtu waa khalad" });
        }

        // Isbarbardhig password-ka
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Xogtu waa khalad" });
        }

        // Samee Token (JWT)
        const token = jwt.sign(
            { id: admin._id }, 
            process.env.JWT_SECRET, // Waxaa fiican inaad u isticmaasho process.env.JWT_SECRET
            { expiresIn: '1h' }
        );

        res.status(200).json({
            success: true,
            token,
            admin: { email: admin.email, username: admin.username }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Cillad ayaa dhacday" });
    }
};


