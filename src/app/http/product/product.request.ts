import z from "zod";

export const createProductSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(255, "Name must be less than 255 characters"),
  description: z.string().optional(),
  price: z.number().min(0, "Price must be greater than 0"),
  stock: z.number().min(0, "Stock must be greater than 0"),
});

export const updateProductSchema = createProductSchema.partial();

export type CreateProductRequest = z.infer<typeof createProductSchema>;
export type UpdateProductRequest = z.infer<typeof updateProductSchema>;
