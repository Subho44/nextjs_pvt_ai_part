import connectdb from "../../../../lib/mongodb.js";
import User from "../../../../models/User.js";
import transporter from "../../../../lib/mailer.js";

export async function POST(request) {

  try {

    // DATABASE CONNECT
    await connectdb();

    // GET EMAIL
    const body = await request.json();

    const email = body.email;

    // FIND USER
    let user = await User.findOne({
      email: email,
    });

    // CREATE USER IF NOT EXISTS
    if (!user) {

      user = await User.create({
        email: email,
        role: "user",
      });
    }

    // GENERATE OTP
    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // SAVE OTP
    user.otp = otp;

    await user.save();

    // SEND EMAIL
    await transporter.sendMail({

      from: process.env.EMAIL_USER,

      to: email,

      subject: "OTP Verification",

      html: `
        <h2>Your OTP Code</h2>
        <h1>${otp}</h1>
      `,
    });

    // SUCCESS RESPONSE
    return Response.json({
      success: true,
      message: "OTP Sent Successfully",
    });

  } catch (error) {

    console.log(error);

    return Response.json({
      success: false,
      message: error.message,
    });
  }
}