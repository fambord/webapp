import { UserGroup } from "@/features/user/types";

export interface RegisterUserRequest {
  username: string;
  email: string;
  password: string;
  group: UserGroup;
  firstName?: string;
  birthDate?: string;
}

export interface RegisterUserResponse {
  message: string;
  user: {
    username: string;
    email: string;
    group: UserGroup;
  };
}
