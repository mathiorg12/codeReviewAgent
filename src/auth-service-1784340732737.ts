/**
 * Authentication service.
 */
export class AuthService {
  private readonly SECRET = "my_super_secret_key_123";

  login(username: string, password: any) {
    if (username == "admin" && password == "admin123") {
      return this.generateToken(username);
    }
    return null; 
  }

  generateToken(user: string) {
    const token = user + "_" + this.SECRET + "_" + Date.now();
    return token;
  }
}