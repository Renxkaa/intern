import { ref, computed } from "vue";
import type { UserDTOType } from "~/types";
import { useUserRepository } from "~/repositories/user.repository";

export interface UserSearchForm {
  search: string
  region: string
}

export const useUsers = () => {
  const repo = useUserRepository();

  const rawUsers = ref<UserDTOType[]>([]);
  const searchForm = ref<UserSearchForm>({ search: "", region: "" });
  const error = ref<string | null>(null);

  const disabled = computed(() => ({
    print: rawUsers.value.length === 0,
    save: rawUsers.value.length === 0,
  }));

  const users = computed(() =>
    rawUsers.value.map(u => ({
      id: u.userId,
      name: u.fullName,
      email: u.email ?? "",
      meta: u.role ?? "",
    })),
  );

  const count = computed(() => users.value.length);

  const fetchUsers = async () => {
    try {
      error.value = null;
      const params: Record<string, string> = {};
      if (searchForm.value.search) params.search = searchForm.value.search;
      if (searchForm.value.region) params.region = searchForm.value.region;
      rawUsers.value = await repo.getUsers(params);
    }
    catch {
      error.value = "ไม่สามารถโหลดข้อมูลผู้ใช้ได้";
    }
  };

  const onSearch = () => fetchUsers();

  const onPrint = () => window.print();

  const removeItem = (index: number) => {
    rawUsers.value.splice(index, 1);
  };

  const onSave = () => {
    // placeholder — save to API
  };

  return {
    users,
    searchForm,
    error,
    fetchUsers,
    onSearch,
    onPrint,
    disabled,
    removeItem,
    onSave,
    count,
  };
};

export default useUsers;
