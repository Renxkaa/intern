<template>
  <v-data-table
    :headers="headers"
    :items="organizations"
    :items-per-page="10"
    :items-per-page-options="[{ value: 10, title: '10' }, { value: 25, title: '25' }, { value: 50, title: '50' }]"
    class="org-table mt-6"
    :hide-default-footer="true"
    item-value="id"
  >
    <!-- Body -->
    <template #item="{ item }">
      <tr>
        <td class="text-body-2 pa-4 text-grey-darken-4 border-b-sm border-b-grey-lighten-2 text-center">
          {{ item.index }}
        </td>
        <td class="text-body-2 pa-4 text-grey-darken-4 border-b-sm border-b-grey-lighten-2">
          {{ item.type }}
        </td>
        <td class="text-body-2 pa-4 text-grey-darken-4 border-b-sm border-b-grey-lighten-2">
          {{ item.ministry }}
        </td>
        <td class="text-body-2 pa-4 text-grey-darken-4 border-b-sm border-b-grey-lighten-2">
          {{ item.name }}
        </td>
        <td class="text-body-2 pa-4 text-grey-darken-4 border-b-sm border-b-grey-lighten-2 text-center">
          <div class="d-flex ga-2 justify-center">
            <v-btn
              size="small"
              variant="outlined"
              color="#616161"
              rounded="md"
              class="text-body-2"
            >
              ตรวจสอบ
            </v-btn>
            <v-btn
              size="small"
              variant="outlined"
              color="#f1b427"
              rounded="md"
              class="text-body-2"
            >
              แก้ไข
            </v-btn>
          </div>
        </td>
      </tr>
    </template>

    <!-- Footer -->
    <template #bottom>
      <div class="d-flex align-center justify-end ga-4 pa-4 border-t-sm border-t-grey bg-grey-lighten-4">
        <span class="text-body-2 text-medium-emphasis">
          จำนวนรายการที่แสดง
        </span>
        <v-select
          :model-value="10"
          :items="[10, 25, 50]"
          density="compact"
          variant="outlined"
          hide-details
          style="width: 80px;"
        />
        <span class="text-body-2 text-medium-emphasis">
          ต่อหนึ่งหน้า
        </span>
        <span class="text-body-2 text-medium-emphasis ml-4">
          1-{{ organizations.length }} จาก {{ organizations.length }}
        </span>
        <div class="d-flex align-center">
          <v-btn
            icon="mdi-chevron-left"
            size="small"
            variant="text"
            disabled
          />
          <v-btn
            icon="mdi-chevron-right"
            size="small"
            variant="text"
            disabled
          />
        </div>
      </div>
    </template>
  </v-data-table>
</template>

<script setup lang="ts">
import type { OrganizationRow } from "~/composables/useOrganization";

defineProps<{
  organizations: OrganizationRow[]
  headers: Record<string, unknown>[]
}>();
</script>

<style scoped>
.org-table {
  max-width: 1538px;
  border: 1px solid #bdbdbd;
  border-radius: 8px;
  overflow: hidden;
  border-collapse: separate;
  border-spacing: 0;
}

.org-table :deep(table) {
  border-collapse: separate;
  border-spacing: 0;
}

.org-table :deep(.org-th) {
  background-color: #FBC02D !important;
  color: #FFFFFF !important;
  font-size: 0.875rem !important;
  font-weight: 700 !important;
  padding: 16px !important;
}
</style>
