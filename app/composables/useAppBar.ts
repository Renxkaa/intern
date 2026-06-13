import type { SSOLoginInfo } from "~/types";
import { useBaseRepository } from "~/repositories/base.repository";

export const useAppBar = () => {
  const repo = useBaseRepository();
  const district = ref("อำเภอบางสะพาน");
  const registrar = ref("นายทะเบียน : นายทะบียน ผู้ช่วยทดสอบระบบ");
  const operator = ref("ผู้ปฏิบัติงาน : นายทะเบียน ผู้ช่วยทดสอบ");

  const fetchSession = async () => {
    try {
      const data = await repo.get<SSOLoginInfo>("/api/sso/login/v1/info");

      if (data) {
        // district = workplace.description
        if (data.boraEmployee?.workplace?.description) {
          district.value = data.boraEmployee.workplace.description;
        }

        // registrar = title + firstName + lastName
        if (data.user) {
          const title = data.user.title?.description?.thai?.shortPrint ?? "";
          const fullName = [data.user.firstName, data.user.lastName]
            .filter(Boolean)
            .join(" ");
          registrar.value = `นายทะเบียน : ${title} ${fullName}`;
        }

        // operator = position
        if (data.boraEmployee?.position) {
          operator.value = `ผู้ปฏิบัติงาน : ${data.boraEmployee.position}`;
        }
      }
    }
    catch {
      // fallback to default values
    }
  };

  return { district, registrar, operator, fetchSession };
};
