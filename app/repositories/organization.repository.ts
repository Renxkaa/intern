import type { QueryParams, OrganizationDTO } from "~/types";
import { useBaseRepository } from "./base.repository";

export const useOrganizationRepository = () => {
  const { get } = useBaseRepository();

  const getOrganizations = async (params?: QueryParams): Promise<OrganizationDTO[]> => {
    return await get<OrganizationDTO[]>("/api/imauth/v1/organize/", params);
  };

  return { getOrganizations };
};

export default useOrganizationRepository;
