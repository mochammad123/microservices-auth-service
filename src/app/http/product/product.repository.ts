import { query } from "../../../libs/config/database";

export default class ProductRepository {
  async findById(id: number): Promise<IProduct.ResponseProduct | null> {
    const result = await query(
      `SELECT * FROM products WHERE id = $id LIMIT 1`,
      [id]
    );

    return result.rows[0] || null;
  }

  async getAll(): Promise<IProduct.ResponseProduct[]> {
    const result = await query(
      `SELECT * FROM products ORDER BY created_at DESC`
    );

    return result.rows;
  }

  async create(
    data: IProduct.RequestCreateProduct
  ): Promise<IProduct.ResponseProduct> {
    const result = await query(
      `INSERT INTO products (name, description, price, stock, user_id) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [data.name, data.description, data.price, data.stock, data.userId]
    );

    return result.rows[0];
  }

  async update(
    id: number,
    data: IProduct.RequestUpdateProduct
  ): Promise<IProduct.ResponseProduct | null> {
    const result = await query(
      `UPDATE products 
        SET name = COALESCE($1, name),
        description = COALESCE($2, description),
        price = COALESCE($3, price),
        stock = COALESCE($4, stock)
        WHERE id = $5 RETURNING *`,
      [data.name, data.description, data.price, data.stock, id]
    );

    return result.rows[0] || null;
  }

  async delete(id: number): Promise<boolean> {
    const result = await query(`DELETE FROM products WHERE id = $1`, [id]);

    return (result.rowCount || 0) > 0;
  }
}
