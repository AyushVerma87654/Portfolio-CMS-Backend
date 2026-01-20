import verifyAccessToken from "../services/verifyAccessToken.js";

const verifyUser = async (req, res, next) => {
  try {
    const result = await verifyAccessToken(req.headers.authorization);

    if (!result.user) {
      return res.status(401).json({ message: result.message });
    }

    req.authUser = result.user;
    next();
  } catch (err) {
    return res.status(500).json({ message: "Auth verification failed" });
  }
};

export default verifyUser;
