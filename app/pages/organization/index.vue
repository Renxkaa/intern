<template>
  <div class="pa-4">
    <!-- Breadcrumb -->
    <div class="d-flex align-center text-medium-emphasis mb-5 text-body-2 font-weight-medium">
      <span
        class="d-inline-flex align-center text-grey-darken-1 cursor-pointer"
        @click="$router.push('/')"
      >
        <v-icon
          icon="mdi-chevron-left"
          size="18"
          class="mr-1"
        />ย้อนกลับ
      </span>
      <span class="mx-2 text-grey-lighten-1">/</span>
      <span class="text-grey-darken-4 font-weight-bold">ระบบทะเบียนออนไลน์</span>
    </div>

    <!-- Page Title -->
    <h1 class="text-h3 font-weight-bold text-black mb-2">
      การจัดการหน่วยงาน
    </h1>

    <!-- Row 1: Radio -->
    <v-row
      no-gutters
      class="mt-4"
    >
      <v-col cols="12">
        <v-radio-group
          v-model="organizationType"
          label="ประเภทองค์กร"
          class="org-radio-group text-black"
        >
          <v-radio
            v-for="opt in typeOptions"
            :key="opt.value"
            :value="opt.value"
          >
            <template #label>
              <span class="text-body-1 font-weight-medium text-black">{{ opt.title }}</span>
            </template>
          </v-radio>
        </v-radio-group>
      </v-col>
    </v-row>

    <!-- Row 2: Search + Add button -->
    <v-row
      class="mt-4 align-center"
      no-gutters
    >
      <v-col
        cols="12"
        sm="6"
        md="4"
      >
        <v-text-field
          v-model="keyword"
          label="ค้นหาชื่อหน่วยงาน"
          placeholder="กรอกชื่อหน่วยงาน"
          append-inner-icon="mdi-magnify"
          persistent-placeholder
        />
      </v-col>

      <v-spacer />

      <v-col cols="auto">
        <v-btn
          color="#f1b427"
          variant="flat"
          prepend-icon="mdi-plus"
          class="font-weight-bold text-white px-5 text-none"
          height="44"
          rounded="lg"
          @click="showAddDialog = true"
        >
          เพิ่มหน่วยงาน
        </v-btn>
      </v-col>
    </v-row>

    <!-- Add Organization Dialog -->
    <OrganizationAddDialog
      v-model="showAddDialog"
      @submit="onOrgAdded"
    />

    <!-- Data Table -->
    <OrganizationTable
      :organizations="organizations"
      :headers="headers"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import OrganizationAddDialog from "~/components/OrganizationAddDialog.vue";
import OrganizationTable from "~/components/OrganizationTable.vue";
import { useOrganization, typeOptions, headers } from "~/composables/useOrganization";
import type { OrganizationDTO } from "~/types";

definePageMeta({
  layout: "default",
});

const {
  organizationType,
  keyword,
  rawOrganizations,
  fetchOrganizations,
  organizations,
} = useOrganization();

const showAddDialog = ref(false);

const onOrgAdded = (dto: OrganizationDTO) => {
  rawOrganizations.value.push(dto);
};

onMounted(() => fetchOrganizations());
</script>

<style scoped>
.org-radio-group :deep(.v-label.v-label--clickable) {
  color: #000000;
  font-size: 1.05rem;
  font-weight: 500;
  margin-bottom: 6px;
}

.org-radio-group :deep(.v-selection-control-group--inline) {
  margin-top: 2px;
  gap: 16px;
}

.org-radio-group :deep(.v-radio .v-selection-control__input) {
  width: 20px;
  height: 20px;
  flex: none;
}

.org-radio-group :deep(.v-radio .v-icon) {
  font-size: 20px;
}
</style>
