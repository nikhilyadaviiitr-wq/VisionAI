import { getAuth } from "firebase-admin/auth"
import crypto from "crypto"
import { app } from "../config/firebase.js"
import User from "../models/user.model.js"
import redis from "../../../shared/redis/redis.js"

export const login = async (req, res) => {
  try {
    const { token } = req.body

    if (!token) {
      return res.status(400).json({ message: "Token is required" })
    }

    const decoded = await getAuth(app).verifyIdToken(token)

    let user = await User.findOne({
      firebaseUid: decoded.uid
    })

    if (!user) {
      user = await User.create({
        firebaseUid: decoded.uid,
        name: decoded.name,
        email: decoded.email,
        avatar: decoded.picture
      })
    }

    const sessionID = crypto.randomUUID()

    await redis.set(
      `session-${sessionID}`,
      JSON.stringify({
        userId: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar
      }),
      "EX",
      7 * 24 * 60 * 60
    )

    res.cookie("session", sessionID, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000
    })

    return res.status(200).json(user)

  } catch (error) {
    console.log("Login error:", error)
    return res.status(500).json({ message: "Internal server error" })
  }
}

export const logout = async (req, res) => {
  try {
    const sessionID = req.cookies?.session

    if (sessionID) {
      await redis.del(`session-${sessionID}`)
    }

    res.clearCookie("session", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict"
    })

    return res.status(200).json({ message: "Logged out successfully" })

  } catch (error) {
    console.log("Logout error:", error)
    return res.status(500).json({ message: "Internal server error" })
  }
}
