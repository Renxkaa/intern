import type { QueryParams, UserDTOType } from "~/types";
import { useBaseRepository } from "./base.repository";

export const useUserRepository = () => {
  const { get } = useBaseRepository();

  const getUsers = async (params?: QueryParams): Promise<UserDTOType[]> => {
    return await get<UserDTOType[]>("/users", params);
  };

  const getUserById = async (id: number): Promise<UserDTOType> => {
    return await get<UserDTOType>(`/users/${id}`);
  };

  return { getUsers, getUserById };
};

export default useUserRepository;
