import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const adminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Fadlan geli magaca admin-ka'],
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Fadlan geli email-ka'],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, 'Fadlan geli password-ka'],
        minlength: 6
    },
    role: {
        type: String,
        default: 'admin'
    }
}, { timestamps: true });

// Password-ka hash ka dhig ka hor intaanan la keydin
adminSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 12);
});

const adminmodel = mongoose.model('Admin', adminSchema);
export default adminmodel;