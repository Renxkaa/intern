import { computed, ref, watch } from "vue";
import type { Ref } from "vue";
import type { OrganizationDTO } from "~/types";
import { usePopRepository } from "~/repositories/pop.repository";

export interface OrganizationForm {
  orgType: string
  organizeName: string
  authorizedPID: string
  authorizedFullname: string
  authorizedPosition: string
  workplaceName: string
  address: string
  province: string
  district: string
  subdistrict: string
  telephone: string
  email: string
  coPID: string
  coFullname: string
  coTel: string
  coEmail: string
  documentNo: string
  documentDate: string
}

const emptyForm = (): OrganizationForm => ({
  orgType: "",
  organizeName: "",
  authorizedPID: "",
  authorizedFullname: "",
  authorizedPosition: "",
  workplaceName: "",
  address: "",
  province: "",
  district: "",
  subdistrict: "",
  telephone: "",
  email: "",
  coPID: "",
  coFullname: "",
  coTel: "",
  coEmail: "",
  documentNo: "",
  documentDate: "",
});

const requiredRule = (v: string) => (v && v.trim().length > 0) || "กรุณากรอกข้อมูล";

const buildFullname = (title: string, firstName: string, lastName: string): string => {
  const parts = [title, firstName, lastName].filter(Boolean);
  return parts.join(" ");
};

export const useOrganizationForm = (rawOrganizations?: Ref<OrganizationDTO[]>) => {
  const { getPopByPid } = usePopRepository();
  const showAddDialog = ref(false);
  const form = ref<OrganizationForm>(emptyForm());
  const fetchingAuth = ref(false);
  const fetchingCo = ref(false);

  const closeAddDialog = () => {
    showAddDialog.value = false;
    form.value = emptyForm();
  };

  const buildDTO = (): OrganizationDTO => ({
    organizeID: Date.now(),
    organizeType: form.value.orgType,
    organizeName: form.value.organizeName,
    department: `${form.value.district} → ${form.value.subdistrict}`,
    ministry: form.value.province,
    authorizedPID: Number.parseInt(form.value.authorizedPID.replace(/-/g, "")) || 0,
    authorizedFullname: form.value.authorizedFullname,
    position: form.value.authorizedPosition,
    addressName: form.value.workplaceName,
    addressDesc: form.value.address,
    ccDesc: form.value.province,
    aaDesc: form.value.district,
    ttDesc: form.value.subdistrict,
    telephone: form.value.telephone,
    email: form.value.email,
    documentNo: form.value.documentNo,
    documentFile: form.value.documentDate,
    active: 1,
    addDate: new Date().toISOString().slice(0, 10),
    updDate: null,
    addEmp: 0,
    updEmp: 0,
    addDateEmp: new Date().toISOString().slice(0, 10),
    updDateEmp: null,
    requestPID: 0,
    updatePID: 0,
    coPID: Number.parseInt(form.value.coPID.replace(/-/g, "")) || 0,
    coEmail: form.value.coEmail,
    coTel: form.value.coTel,
  } as OrganizationDTO);

  const submitAndContinue = (): OrganizationDTO | null => {
    const dto = buildDTO();
    if (rawOrganizations) {
      rawOrganizations!.value.push(dto);
    }
    // Clear form but keep dialog open for next entry
    form.value = emptyForm();
    return dto;
  };

  /**
   * Fetch population data for ผู้มีอำนาจลงนาม PID and auto-fill ชื่อ-สกุล.
   */
  const fetchAuthByPid = async () => {
    const pid = form.value.authorizedPID.replace(/\D/g, "");
    if (pid.length !== 13) return;
    fetchingAuth.value = true;
    try {
      const data = await getPopByPid(pid);
      form.value.authorizedFullname = buildFullname(data.title.description, data.firstName, data.lastName);
    }
    catch {
      // silently ignore — user can fill manually
    }
    finally {
      fetchingAuth.value = false;
    }
  };

  /**
   * Fetch population data for เจ้าหน้าที่ผู้ประสานงาน PID and auto-fill ชื่อ-สกุล.
   */
  const fetchCoByPid = async () => {
    const pid = form.value.coPID.replace(/\D/g, "");
    if (pid.length !== 13) return;
    fetchingCo.value = true;
    try {
      const data = await getPopByPid(pid);
      form.value.coFullname = buildFullname(data.title.description, data.firstName, data.lastName);
    }
    catch {
      // silently ignore — user can fill manually
    }
    finally {
      fetchingCo.value = false;
    }
  };

  // Auto‑trigger lookups when raw PID reaches 13 digits
  watch(() => form.value.authorizedPID, (pid) => {
    if (pid.replace(/\D/g, "").length === 13) fetchAuthByPid();
  });

  watch(() => form.value.coPID, (pid) => {
    if (pid.replace(/\D/g, "").length === 13) fetchCoByPid();
  });

  const requiredFields: (keyof OrganizationForm)[] = [
    "orgType", "organizeName",
    "authorizedPID", "authorizedFullname", "authorizedPosition",
    "workplaceName", "address", "province", "district", "subdistrict",
    "telephone", "email",
    "coPID", "coFullname", "coTel", "coEmail",
    "documentNo", "documentDate",
  ];

  const isFormValid = computed(() => {
    return requiredFields.every(k => (form.value[k] ?? "").trim().length > 0);
  });

  return {
    showAddDialog,
    form,
    closeAddDialog,
    submitAndContinue,
    requiredRule,
    fetchAuthByPid,
    fetchCoByPid,
    fetchingAuth,
    fetchingCo,
    isFormValid,
  };
};
