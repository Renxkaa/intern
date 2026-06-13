<template>
  <v-navigation-drawer
    v-model="internalDrawer"
    app
    permanent
    width="260"
    class="sidebar"
  >
    <div class="d-flex flex-column pa-8 h-100 justify-space-between">
      <!-- Menu Items -->
      <div class="menu-list">
        <template
          v-for="(item, i) in menuItems"
          :key="i"
        >
          <div
            class="d-flex align-center menu-item py-3"
            style="cursor: pointer"
            @click="navigate(item.to)"
          >
            <img
              v-if="item.icon?.startsWith('/')"
              :src="item.icon"
              width="20"
              height="20"
              alt=""
            >
            <v-icon
              v-else
              size="20"
              color="medium-emphasis"
            >
              {{ item.icon }}
            </v-icon>
            <span class="text-body-2 font-weight-medium ml-2">{{ item.title }}</span>
          </div>
          <v-divider
            v-if="i === 0"
            :thickness="1"
            color="#E0E0E0"
            class="my-4"
          />
        </template>
      </div>

      <!-- Version -->
      <div class="d-flex align-center version-row">
        <v-icon
          size="14"
          color="#888888"
        >
          mdi-tag-outline
        </v-icon>
        <span class="text-caption text-grey">v.1.10.1</span>
      </div>
    </div>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

const props = defineProps<{
  drawer: boolean
  menuItems: Array<{ title: string, to?: string, icon?: string }>
}>();

const emits = defineEmits<{
  (e: "update:drawer", value: boolean): void
}>();

const internalDrawer = computed({
  get: () => props.drawer,
  set: (val: boolean) => emits("update:drawer", val),
});

const router = useRouter();

const navigate = (to?: string) => {
  if (to) router.push(to);
};
</script>

<style scoped>
.sidebar {
  border-right: 2px solid #E0E0E0;
  background-color: #FFFFFF;
  height: 100vh;
  overflow: hidden;
}

.menu-item {
  gap: 12px;
}

.menu-item:hover {
  background-color: rgba(0, 0, 0, 0.04);
  border-radius: 8px;
}

.version-row {
  gap: 8px;
}
</style>
