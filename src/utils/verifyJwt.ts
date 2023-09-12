import jwt, { JwtPayload } from "jsonwebtoken";

export function verifyJWTValidity(token: string): boolean {
  try {
    const decodedToken = jwt.decode(token) as JwtPayload;

    // Verifique se o token possui uma data de expiração
    if (decodedToken && typeof decodedToken?.exp === "number") {
      const currentTime = Math.floor(Date.now() / 1000);
      return decodedToken.exp < currentTime; // Retorna true se o token expirou
    }

    return true; // Retorna true se o token não possui uma data de expiração
  } catch (error) {
    return true; // Retorna true se houver algum erro na decodificação do token
  }
}
