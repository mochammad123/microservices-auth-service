import { query } from "../../../libs/config/database";
import bcrypt from "bcryptjs";

export default class AuthRepository {
  async findById(id: number): Promise<IUser.ResponseUser | undefined> {
    const result = await query(
      `SELECT id, username, name, created_at, updated_at FROM users WHERE id = $1 LIMIT 1`,
      [id],
    );

    return result.rows[0] || undefined;
  }

  async findByUsername(
    username: string,
  ): Promise<IUser.ResponseUser | undefined> {
    const result = await query(
      `SELECT id, username, name, created_at, updated_at FROM users WHERE username = $1 LIMIT 1`,
      [username],
    );

    return result.rows[0] || undefined;
  }

  async findByUsernameForLogin(
    username: string,
  ): Promise<IUser.ResponseUserWithPassword | undefined> {
    const result = await query(
      `SELECT id, username, password, name, created_at, updated_at FROM users WHERE username = $1 LIMIT 1`,
      [username],
    );

    return result.rows[0] || undefined;
  }

  async create(data: IUser.RequestRegister): Promise<IUser.ResponseUser> {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const result = await query(
      `INSERT INTO users (username, password, name) VALUES  ($1, $2, $3)
        RETURNING id, username, name, created_at, updated_at`,
      [data.username, hashedPassword, data.name || null],
    );

    return result.rows[0];
  }

  async comparePassword(
    plainPassword: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}
