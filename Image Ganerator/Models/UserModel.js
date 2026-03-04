import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    minlength: [2, "Name must be at least 2 characters"],
    maxlength: [100, "Name too long"],
  },

  phone: {
    type: String,
    unique: true,
    trim: true,
    validate: {
      validator: function (v) {    
        return /^\+?[1-9]\d{1,14}$/.test(v);
      },
      message: (props) => `${props.value} is not a valid phone number`,
    },
  },

  email: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
      "Please enter a valid email address",
    ], 
  },

  password: {
    type: String,
    minlength: [6, "Password must be at least 6 characters"],
  },

  otp: {
    type: String,
    default: null,
  },

  otpExpires: {
    type: Date,
    default: null,
  },

  isVerified: { 
    type: Boolean,
    default: false,
  },
}, 
{ timestamps: true }
);

export const User = mongoose.model('User', userSchema);
//1-have a process of login firstly have input where user can enter phone number or email jo user enter karega input pe  uspe opt jayegi 
//2-phir dusre page pe otp enter karte ka rahege or resend karne ka bhi hoga
//3- phir jase hi otp conform hua use bad 3 page mai password set karne ka rahega 

