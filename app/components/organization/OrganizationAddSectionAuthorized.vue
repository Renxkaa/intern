<template>
  <v-row dense>
    <v-col
      cols="12"
      sm="6"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        เลขประจำตัว <span class="text-error">*</span>
      </v-label>
      <v-text-field
        v-model="pidDisplay"
        inputmode="numeric"
        maxlength="17"
        type="tel"
        placeholder="0-0000-00000-00-0"
        :rules="[requiredRule]"
      >
        <template #append-inner>
          <v-btn
            :loading="fetching"
            density="compact"
            icon="mdi-magnify"
            size="small"
            variant="text"
            @click="$emit('search')"
          />
        </template>
      </v-text-field>
    </v-col>

    <v-col
      cols="12"
      sm="6"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        ชื่อ - สกุล <span class="text-error">*</span>
      </v-label>
      <v-text-field
        :model-value="form.authorizedFullname"
        placeholder="กรุณากรอกชื่อ-สกุล"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:authorizedFullname', $event)"
      />
    </v-col>

    <v-col cols="12">
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        ตำแหน่ง <span class="text-error">*</span>
      </v-label>
      <v-text-field
        :model-value="form.authorizedPosition"
        placeholder="กรุณากรอกตำแหน่ง"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:authorizedPosition', $event)"
      />
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { OrganizationForm } from "~/composables/useOrganizationForm";
import { formatPid, unformatPid } from "~/composables/usePidFormatter";

const props = defineProps<{
  form: OrganizationForm
  requiredRule: (v: string) => string | true
  fetching: boolean
}>();

const emit = defineEmits<{
  (e: "update:authorizedPID" | "update:authorizedFullname" | "update:authorizedPosition", val: string): void
  (e: "search"): void
}>();

const pidDisplay = computed({
  get: () => formatPid(props.form.authorizedPID),
  set: (val: string) => emit("update:authorizedPID", unformatPid(val)),
});
</script>
