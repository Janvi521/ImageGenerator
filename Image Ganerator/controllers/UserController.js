import { User } from "../Models/UserModel.js";
import nodemailer from "nodemailer";
import bcrypt, { genSalt } from "bcrypt";
// import twilio from "twilio";

// Twilio credentials from env
// const accountSid = process.env.TWILIO_SID;
// const authToken = process.env.TWILIO_AUTH_TOKEN;
// const twilioClient = twilio(accountSid, authToken);
// const twilioNumber = process.env.TWILIO_NUMBER;

// Send OTP
export const sendOtp = async (req, res) => {
  try {
    const { email, phone } = req.body;
    if (!email && !phone)
      return res.status(400).json({ message: "Email or phone required" });

    let user = await User.findOne({ $or: [{ email }, { phone }] });
    // if(user){
    //     return res.status(400).json({message:"User already exists "})
    // }

    if (!user) user = new User({ email, phone });

    const generateOtp = Math.floor(100000 + Math.random() * 900000).toString();

    const saltkey = await bcrypt.genSalt(12);
    const otp = await bcrypt.hash(generateOtp, saltkey);
    console.log("bcryped_OTP", otp);

    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 min
    await user.save();

    if (email) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.EMAIL_USER, pass: "mijn nnsr oldf qonl" },
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Your OTP for Login/Signup",
        text: `Your OTP is ${generateOtp}. It will expire in 10 minutes.`,
      };

      await transporter.sendMail(mailOptions);
    }

    // Send OTP via SMS
    // if (phone) {
    //     await twilioClient.messages.create({
    //         body: `Your OTP is ${otp}. It will expire in 10 minutes.`,
    //         from: twilioNumber,
    //         to: phone.startsWith("+") ? phone : `+91${phone}` // add country code if needed
    //     });
    // }

    res.status(200).json({ message: "OTP sent successfully" });
  } catch (err) {
    console.log("errr", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

//  Verify OTP
export const verifyOtp = async (req, res) => {
  try {
    const { email, phone, otp } = req.body;
    if (!otp || (!email && !phone))
      return res.status(400).json({ message: "OTP and email/phone required" });

    const user = await User.findOne({ $or: [{ email }, { phone }] });
    if (!user) return res.status(400).json({ message: "User not found" });

    if (!user.otp || !bcrypt.compare(otp, user.otp))
      return res.status(400).json({ message: "Invalid OTP" });
    if (user.otpExpires < new Date())
      return res.status(400).json({ message: "OTP expired" });

    user.isVerified = true;
    user.otp = null;
    user.otpExpires = null;
    await user.save();

    res
      .status(200)
      .json({ message: "OTP verified successfully", userId: user._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const setPassword = async (req, res) => {
  try {
    const { phone, email, password } = req.body;
    if (!phone && !email)
      return res
        .status(400)
        .json({ message: "phone Number or email is requied " });
    const user = await User.findOne({ $or: [{ email }, { phone }] });
    if (!user) return res.status(400).json({ message: "user not found " });

    if (!password) {
      return res.status(400).json({ message: "password is requied" });
    }
    const saltkey = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, saltkey);

    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({ message: "Password Added " });
  } catch (er) {
    return res.status(500).json({ message: "Internal server error", er });
  }
};
