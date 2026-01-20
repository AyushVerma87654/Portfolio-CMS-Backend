import { supabase } from "../db/supabase.js";
import { UserModel } from "../models/UserModel.js";

const verifyAccessToken = async (authHeader) => {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { message: "No token provided" };
  }

  const token = authHeader.split(" ")[1];

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);

  if (user) {
    const authUser = await UserModel.getUserById(user.id);
    return { user: authUser.data };
  } else return { message: error };
};

export default verifyAccessToken;
