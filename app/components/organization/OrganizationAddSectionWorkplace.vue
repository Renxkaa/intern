<template>
  <v-row dense>
    <v-col cols="12">
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        ชื่อสถานที่ <span class="text-error">*</span>
      </v-label>
      <v-text-field
        :model-value="form.workplaceName"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:workplaceName', $event)"
      />
    </v-col>

    <v-col cols="12">
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        ที่อยู่ <span class="text-error">*</span>
      </v-label>
      <v-text-field
        :model-value="form.address"
        placeholder="บ้านเลขที่ ตรอก ซอย ถนน หมู่ที่"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:address', $event)"
      />
    </v-col>

    <v-col
      cols="12"
      sm="4"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        จังหวัด <span class="text-error">*</span>
      </v-label>
      <v-select
        :model-value="form.province"
        :items="provinces"
        append-inner-icon="mdi-chevron-down"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:province', $event)"
      />
    </v-col>

    <v-col
      cols="12"
      sm="4"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        อำเภอ <span class="text-error">*</span>
      </v-label>
      <v-select
        :model-value="form.district"
        :items="districts"
        append-inner-icon="mdi-chevron-down"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:district', $event)"
      />
    </v-col>

    <v-col
      cols="12"
      sm="4"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        ตำบล <span class="text-error">*</span>
      </v-label>
      <v-select
        :model-value="form.subdistrict"
        :items="subdistricts"
        append-inner-icon="mdi-chevron-down"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:subdistrict', $event)"
      />
    </v-col>

    <v-col
      cols="12"
      sm="6"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        เบอร์โทร <span class="text-error">*</span>
      </v-label>
      <v-text-field
        :model-value="form.telephone"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:telephone', $event)"
      />
    </v-col>

    <v-col
      cols="12"
      sm="6"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        อีเมล <span class="text-error">*</span>
      </v-label>
      <v-text-field
        :model-value="form.email"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:email', $event)"
      />
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import type { OrganizationForm } from "~/composables/useOrganizationForm";
import { provinces, districts, subdistricts } from "~/utils/addresses";

defineProps<{
  form: OrganizationForm
  requiredRule: (v: string) => string | true
}>();

/* eslint-disable @typescript-eslint/unified-signatures */
defineEmits<{
  (e: "update:workplaceName", val: string): void
  (e: "update:address", val: string): void
  (e: "update:province", val: string): void
  (e: "update:district", val: string): void
  (e: "update:subdistrict", val: string): void
  (e: "update:telephone", val: string): void
  (e: "update:email", val: string): void
}>();
/* eslint-enable @typescript-eslint/unified-signatures */
</script>
