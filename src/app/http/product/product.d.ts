declare namespace IProduct {
  interface ResponseProduct {
    id: number;
    user_id: number;
    name: string;
    description?: string;
    price: number;
    stock: number;
    created_at: Date;
    updated_at: Date;
  }

  interface RequestCreateProduct {
    userId: number;
    name: string;
    description?: string;
    price: number;
    stock: number;
  }

  interface RequestUpdateProduct {
    name?: string;
    description?: string;
    price?: number;
    stock?: number;
  }
}
