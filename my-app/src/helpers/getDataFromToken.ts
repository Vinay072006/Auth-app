import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export const getDataFromToken = (request: NextRequest) => {
  const token = request.cookies.get("authToken")?.value;

  if (!token) {
    return null; // ⬅️ do NOT call jwt.verify
  }

  try {
    const decoded: any = jwt.verify(
      token,
      process.env.TOKEN_SECRET || "default_secret"
    );
    return decoded.id;
  } catch (error) {
    return null; // ⬅️ token invalid / expired
  }
};
