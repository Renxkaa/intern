<template>
  <div>
    <AppBar />

    <SideBar
      :drawer="drawer"
      :menu-items="menuItems"
    />

    <v-main>
      <v-container
        fluid
        class="px-6"
      >
        <slot />
      </v-container>:
    </v-main>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

defineOptions({ name: "DefaultLayout" });

const menuItems = ref([
  { title: "เมนูหลัก", icon: "/view-grid-outline.png", to: "/" },
  {
    title: "จัดการหน่วยงาน",
    to: "/organization",
    icon: "/office-building.png",
  },
  { title: "การจัดการเจ้าหน้าที่", icon: "/account.png", to: "/users" },
]);

const drawer = ref(true);
</script>

<style scoped>
.subheader {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
