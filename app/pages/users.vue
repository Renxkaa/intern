<template>
  <div>
    <v-container fluid>
      <v-row class="align-center mb-4">
        <v-col>
          <h1 class="text-h4 mb-1">
            ผู้ใช้
          </h1>
          <p class="text-body-2 text-medium-emphasis mb-0">
            จัดการผู้ใช้งานระบบ
          </p>
        </v-col>

        <v-col
          cols="12"
          md="4"
        >
          <v-text-field
            v-model="searchForm.search"
            clearable
            density="comfortable"
            hide-details
            label="ค้นหา (ชื่อ, อีเมล)"
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
            @keyup.enter="onSearch"
          />
        </v-col>

        <v-col
          cols="6"
          md="2"
        >
          <v-select
            v-model="searchForm.region"
            :items="regions"
            clearable
            density="comfortable"
            hide-details
            label="เขต/สาขา"
            variant="outlined"
          />
        </v-col>

        <v-col
          cols="6"
          md="2"
        >
          <v-select
            v-model="statusFilter"
            :items="statusOptions"
            clearable
            density="comfortable"
            hide-details
            label="สถานะ"
            variant="outlined"
          />
        </v-col>

        <v-col
          class="d-flex align-center justify-end ga-2"
          cols="12"
          md="3"
        >
          <v-btn
            :color="showAdvanced ? 'primary' : undefined"
            size="small"
            variant="text"
            @click="showAdvanced = !showAdvanced"
          >
            <v-icon
              class="me-2"
              size="small"
            >
              mdi-tune-variant
            </v-icon>
            ตัวกรองเพิ่มเติม
          </v-btn>
          <v-btn
            prepend-icon="mdi-refresh"
            size="small"
            variant="outlined"
            @click="onReset"
          >
            ล้าง
          </v-btn>
          <v-btn
            color="primary"
            prepend-icon="mdi-magnify"
            variant="flat"
            @click="onSearch"
          >
            ค้นหา
          </v-btn>
        </v-col>
      </v-row>

      <v-expand-transition>
        <v-row
          v-show="showAdvanced"
          class="mb-4"
          dense
        >
          <v-col
            cols="12"
            md="4"
          >
            <v-text-field
              v-model="advancedFilters.position"
              clearable
              density="comfortable"
              hide-details
              label="ตำแหน่ง"
              variant="outlined"
            />
          </v-col>
          <v-col
            cols="12"
            md="4"
          >
            <v-text-field
              v-model="advancedFilters.department"
              clearable
              density="comfortable"
              hide-details
              label="หน่วยงาน"
              variant="outlined"
            />
          </v-col>
        </v-row>
      </v-expand-transition>

      <v-row class="mb-2">
        <v-col>
          <p class="text-subtitle-1 mb-0">
            ผลการค้นหา ({{ count }} รายการ)
          </p>
        </v-col>
      </v-row>

      <v-row>
        <v-col>
          <v-data-table
            :headers="headers"
            :height="tableHeight"
            :items="users"
            class="elevation-1 rounded-lg"
            fixed-header
            hover
            item-key="id"
          >
            <template #[`item.index`]="{ index }">
              <div
                class="text-center"
                style="width: 60px"
              >
                {{ index + 1 }}
              </div>
            </template>
            <template #[`item.actions`]="{ item, index }">
              <div
                class="d-flex ga-1"
                style="width: 80px"
              >
                <v-btn
                  icon
                  size="small"
                  variant="text"
                  @click="onEditRow(item)"
                >
                  <v-icon size="18">
                    mdi-pencil
                  </v-icon>
                </v-btn>
                <v-btn
                  color="error"
                  icon
                  size="small"
                  variant="text"
                  @click="confirmRemove(index)"
                >
                  <v-icon size="18">
                    mdi-delete
                  </v-icon>
                </v-btn>
              </div>
            </template>

            <template #no-data>
              <div class="text-center pa-8 text-medium-emphasis">
                <v-icon
                  class="mb-2"
                  size="48"
                >
                  mdi-database-search
                </v-icon>
                <p class="text-body-1">
                  ไม่พบข้อมูลที่ค้นหา
                </p>
              </div>
            </template>
          </v-data-table>
        </v-col>
      </v-row>

      <v-row class="mt-4">
        <v-col class="d-flex justify-end ga-2">
          <v-btn
            :disabled="disabled.print"
            prepend-icon="mdi-printer"
            variant="outlined"
            @click="onPrint"
          >
            พิมพ์
          </v-btn>
          <v-btn
            :disabled="disabled.save"
            color="primary"
            prepend-icon="mdi-content-save"
            variant="flat"
            @click="onSave"
          >
            บันทึก
          </v-btn>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import useUsers from "~/composables/useUsers";

definePageMeta({ layout: "default" });

const {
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
} = useUsers();

const headers = [
  { title: "::", value: "index", width: 60 },
  { title: "ชื่อ", value: "name" },
  { title: "อีเมล", value: "email" },
  { title: "รายละเอียด", value: "meta" },
  { title: "Actions", value: "actions", width: 80 },
];

const regions = ref<string[]>(["สำนักงานใหญ่", "สาขา 1", "สาขา 2"]);
const statusOptions = ref<string[]>(["Active", "Inactive"]);
const statusFilter = ref<string>("");
const showAdvanced = ref(false);

const advancedFilters = ref({
  position: "",
  department: "",
});

const tableHeight = computed(() => "calc(100vh - 400px)");

const onReset = () => {
  searchForm.value.search = "";
  searchForm.value.region = "";
  statusFilter.value = "";
  advancedFilters.value = { position: "", department: "" };
  showAdvanced.value = false;
  error.value = null;
  fetchUsers();
};

const confirmRemove = async (index: number) => {
  const swal = (await import("sweetalert2")).default;
  const res = await swal.fire({
    cancelButtonColor: "#E53935",
    cancelButtonText: "ยกเลิก",
    confirmButtonText: "ลบ",
    confirmButtonColor: "#E53935",
    icon: "warning" as const,
    showCancelButton: true,
    text: "การดำเนินการนี้ไม่สามารถย้อนกลับได้",
    title: "ลบรายการ?",
  });
  if (res.isConfirmed) removeItem(index);
};

const onEditRow = (item: Record<string, unknown>) => {
  console.log("Edit", item);
};

onMounted(() => fetchUsers());
</script>

<style scoped>
.text-medium-emphasis {
  color: rgba(0, 0, 0, 0.6);
}
</style>
