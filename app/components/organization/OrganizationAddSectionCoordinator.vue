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
        :model-value="form.coFullname"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:coFullname', $event)"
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
        :model-value="form.coTel"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:coTel', $event)"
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
        :model-value="form.coEmail"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:coEmail', $event)"
      />
    </v-col>

    <v-col
      cols="12"
      sm="6"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        เลขที่หนังสือขอใช้ระบบ <span class="text-error">*</span>
      </v-label>
      <v-text-field
        :model-value="form.documentNo"
        placeholder="XXX-XXXX"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:documentNo', $event)"
      />
    </v-col>

    <v-col
      cols="12"
      sm="6"
    >
      <v-label class="text-body-2 font-weight-medium mb-1 d-block">
        ลงวันที่ <span class="text-error">*</span>
      </v-label>
      <v-text-field
        :model-value="form.documentDate"
        type="date"
        placeholder="ดด/วว/ปปปป"
        :rules="[requiredRule]"
        @update:model-value="$emit('update:documentDate', $event)"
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
  (e: "update:coPID" | "update:coFullname" | "update:coTel" | "update:coEmail" | "update:documentNo" | "update:documentDate", val: string): void
  (e: "search"): void
}>();

const pidDisplay = computed({
  get: () => formatPid(props.form.coPID),
  set: (val: string) => emit("update:coPID", unformatPid(val)),
});
</script>
