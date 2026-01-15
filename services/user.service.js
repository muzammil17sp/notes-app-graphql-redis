import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../model/User.js";
import redis from "../redis.js";

export const signup = async (email, password, name) => {
  try {
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = new User({
      name,
      password: hashedPassword,
      email,
    });
    const createdUser = await user.save();
    return createdUser;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const login = async (email, password, res) => {
  try {
    const userExist = await User.findOne({ email });

    if (!userExist) {
      throw new Error("Invalid credentials");
    }

    const matchedPassword = await bcrypt.compare(password, userExist.password);

    if (!matchedPassword) {
      throw new Error("Invalid credentials");
    }
    const jwtToken = jwt.sign({ id: userExist._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    const redisResult = await redis.set(
      `sessionId:${jwtToken}`,
      JSON.stringify({
        id: userExist._id,
        name: userExist.name,
        email: userExist.email,
      }),
      "EX",
      7 * 24 * 60 * 60
    );
    console.log("redisResult", redisResult);

    // Send cookie
    res.cookie(`sessionId`, jwtToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return {
      id: userExist._id,
      name: userExist.name,
      email: userExist.email,
    };
  } catch (error) {
    throw error; // important for GraphQL
  }
};

export const logout = async (req, res) => {


  const sessionId = req.cookies.sessionId;
  if (sessionId) {
    await redis.del(`sessionId:${sessionId}`);
  }
  res.clearCookie("sessionId");
  return "logged out";
};
