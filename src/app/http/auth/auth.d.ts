declare namespace IUser {
  interface ResponseUser {
    id: number;
    username: string;
    password: string;
    name: string;
    created_at: Date;
    updated_at: Date;
  }

  interface RequestRegister
    extends Omit<ResponseUser, "id" | "created_at" | "updated_at"> {}
}
