import { ref, computed, watch } from "vue";
import type { OrganizationDTO } from "~/types";
import { useOrganizationRepository } from "~/repositories/organization.repository";

export interface OrganizationRow {
  id: number
  index: number
  type: string
  ministry: string
  name: string
  actions: string
}

export const typeOptions = [
  { title: "ทั้งหมด", value: "all" },
  { title: "ภาครัฐ", value: "government" },
  { title: "เอกชน", value: "private" },
];

export const orgTypeOptions = [
  { title: "ภาครัฐ", value: "ภาครัฐ" },
  { title: "เอกชน", value: "เอกชน" },
];

export const headers = [
  { title: "ลำดับ", key: "index", align: "center" as const, width: "80px", headerProps: { class: "org-th" } },
  { title: "ประเภทองค์กร", key: "type", align: "start" as const, headerProps: { class: "org-th" } },
  { title: "กระทรวง/กรม", key: "ministry", align: "start" as const, headerProps: { class: "org-th" } },
  { title: "ชื่อหน่วยงาน/สำนัก", key: "name", align: "start" as const, headerProps: { class: "org-th" } },
  { title: "จัดการข้อมูล", key: "actions", align: "center" as const, width: "160px", sortable: false, headerProps: { class: "org-th" } },
];

export const useOrganization = () => {
  const repo = useOrganizationRepository();

  const organizationType = ref("all");
  const keyword = ref("");
  const rawOrganizations = ref<OrganizationDTO[]>([]);
  const loading = ref(false);

  const fetchOrganizations = async () => {
    loading.value = true;
    try {
      const params: Record<string, string> = {};
      if (organizationType.value !== "all") {
        params.orgType = organizationType.value;
      }
      rawOrganizations.value = await repo.getOrganizations(params);
    }
    finally {
      loading.value = false;
    }
  };

  const organizations = computed<OrganizationRow[]>(() => {
    let list = rawOrganizations.value;

    if (organizationType.value === "government") {
      list = list.filter(o => o.organizeType === "ภาครัฐ");
    }
    else if (organizationType.value === "private") {
      list = list.filter(o => o.organizeType === "เอกชน");
    }

    if (keyword.value) {
      const kw = keyword.value.toLowerCase();
      list = list.filter(
        o =>
          o.organizeName.toLowerCase().includes(kw)
          || o.ministry.toLowerCase().includes(kw)
          || o.department.toLowerCase().includes(kw),
      );
    }

    return list.map((o, i) => ({
      id: o.organizeID,
      index: i + 1,
      type: o.organizeType,
      ministry: o.ministry,
      name: o.organizeName,
      actions: "",
    }));
  });

  // Re-fetch from API when type changes
  watch(organizationType, () => {
    fetchOrganizations();
  });

  return {
    organizationType,
    keyword,
    rawOrganizations,
    loading,
    fetchOrganizations,
    organizations,
  };
};
