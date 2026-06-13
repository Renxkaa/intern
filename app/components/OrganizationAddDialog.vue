<template>
  <v-dialog
    :model-value="modelValue"
    max-width="1395"
    persistent
    scrollable
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <v-card
      rounded="lg"
      height="1020"
      color="white"
    >
      <v-card-title class="d-flex align-center pa-4">
        <v-icon class="mr-2">
          mdi-office-building-plus
        </v-icon>
        <span class="text-h6 font-weight-bold">เพิ่มหน่วยงาน</span>
        <v-spacer />
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          @click="closeAddDialog"
        />
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-6">
        <!-- Section 1: ทั่วไป -->
        <OrganizationAddSectionGeneral
          :form="form"
          :required-rule="requiredRule"
          @update:org-type="form.orgType = $event"
          @update:organize-name="form.organizeName = $event"
        />

        <!-- Section 2: ผู้มีอำนาจลงนาม -->
        <v-subheader class="mt-8 mb-4 px-0 font-weight-bold text-grey-darken-3">
          ผู้มีอำนาจลงนาม
        </v-subheader>

        <OrganizationAddSectionAuthorized
          :fetching="fetchingAuth"
          :form="form"
          :required-rule="requiredRule"
          @search="fetchAuthByPid"
          @update:authorized-fullname="form.authorizedFullname = $event"
          @update:authorized-p-i-d="form.authorizedPID = $event"
          @update:authorized-position="form.authorizedPosition = $event"
        />

        <!-- Section 3: สถานที่ทำงาน -->
        <v-subheader class="mt-8 mb-4 px-0 font-weight-bold text-grey-darken-3">
          สถานที่ทำงาน
        </v-subheader>

        <OrganizationAddSectionWorkplace
          :form="form"
          :required-rule="requiredRule"
          @update:address="form.address = $event"
          @update:district="form.district = $event"
          @update:email="form.email = $event"
          @update:province="form.province = $event"
          @update:subdistrict="form.subdistrict = $event"
          @update:telephone="form.telephone = $event"
          @update:workplace-name="form.workplaceName = $event"
        />

        <!-- Section 4: เจ้าหน้าที่ผู้ประสานงาน -->
        <v-subheader class="mt-8 mb-4 px-0 font-weight-bold text-grey-darken-3">
          เจ้าหน้าที่ผู้ประสานงาน
        </v-subheader>

        <OrganizationAddSectionCoordinator
          :fetching="fetchingCo"
          :form="form"
          :required-rule="requiredRule"
          @search="fetchCoByPid"
          @update:co-email="form.coEmail = $event"
          @update:co-fullname="form.coFullname = $event"
          @update:co-p-i-d="form.coPID = $event"
          @update:co-tel="form.coTel = $event"
          @update:document-date="form.documentDate = $event"
          @update:document-no="form.documentNo = $event"
        />
      </v-card-text>

      <v-divider />

      <v-card-actions class="pa-4 d-flex justify-end ga-3">
        <v-btn
          :disabled="!isFormValid"
          color="#f1b427"
          variant="flat"
          prepend-icon="mdi-plus"
          class="font-weight-bold"
          @click="handleSubmit"
        >
          เพิ่มหน่วยงาน
        </v-btn>
        <v-btn
          variant="outlined"
          color="grey-darken-1"
          @click="closeAddDialog"
        >
          ปิด
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { watch } from "vue";
import type { OrganizationDTO } from "~/types";
import { useOrganizationForm } from "~/composables/useOrganizationForm";
import OrganizationAddSectionAuthorized from "~/components/organization/OrganizationAddSectionAuthorized.vue";
import OrganizationAddSectionCoordinator from "~/components/organization/OrganizationAddSectionCoordinator.vue";
import OrganizationAddSectionGeneral from "~/components/organization/OrganizationAddSectionGeneral.vue";
import OrganizationAddSectionWorkplace from "~/components/organization/OrganizationAddSectionWorkplace.vue";

const props = defineProps<{
  modelValue: boolean
}>();

const emit = defineEmits<{
  (e: "update:modelValue", val: boolean): void
  (e: "submit", dto: OrganizationDTO): void
}>();

const {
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
} = useOrganizationForm();

const handleSubmit = () => {
  const dto = submitAndContinue();
  if (dto) {
    emit("submit", dto);
  }
};

// Sync modelValue <-> showAddDialog
watch(() => props.modelValue, (val) => {
  showAddDialog.value = val;
});

watch(showAddDialog, (val) => {
  emit("update:modelValue", val);
});
</script>
