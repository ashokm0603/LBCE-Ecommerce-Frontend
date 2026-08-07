import jwt from "jsonwebtoken";
export const DecodedToken = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    return "token Not present";
  } else {
    const decodedToken = await jwt.decode(
      token,
      "tfdgjhkaKSD7EY4WQESKGFJ657SDAFYU",
    );
    console.log(decodedToken);

    return decodedToken;
  }
};

