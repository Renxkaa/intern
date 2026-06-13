import type { PopDTO } from "~/types";
import { useBaseRepository } from "./base.repository";

export const usePopRepository = () => {
  const { get } = useBaseRepository();

  const getPopByPid = async (pid: string): Promise<PopDTO> => {
    return await get<PopDTO>(`/api/ors/v1/pop/${pid}`);
  };

  return { getPopByPid };
};

export default usePopRepository;
