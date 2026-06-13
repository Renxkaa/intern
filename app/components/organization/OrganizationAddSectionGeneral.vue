<template>
  <v-row dense>
    <v-col
      cols="12"
      sm="6"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        ประเภทองค์กร <span class="text-error">*</span>
      </v-label>
      <v-select
        :model-value="form.orgType"
        :items="orgTypeOptions"
        placeholder="กรุณาเลือกประเภท"
        append-inner-icon="mdi-chevron-down"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:orgType', $event)"
      />
    </v-col>

    <v-col
      cols="12"
      sm="6"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        ชื่อหน่วยงาน/สำนัก <span class="text-error">*</span>
      </v-label>
      <v-text-field
        :model-value="form.organizeName"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:organizeName', $event)"
      />
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import type { OrganizationForm } from "~/composables/useOrganizationForm";
import { orgTypeOptions } from "~/composables/useOrganization";

defineProps<{
  form: OrganizationForm
  requiredRule: (v: string) => string | true
}>();

defineEmits<{
  (e: "update:orgType" | "update:organizeName", val: string): void
}>();
</script>
