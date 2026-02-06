declare namespace IUser {
  interface ResponseUser {
    id: number;
    username: string;
    password: string;
    name: string;
    created_at: Date;
    updated_at: Date;
  }

  interface ResponseUserWithPassword extends ResponseUser {
    password: string;
  }

  interface RequestRegister extends Omit<
    ResponseUserWithPassword,
    "id" | "created_at" | "updated_at"
  > {}
}
