<template>
  <v-app-bar
    height="90"
    elevate-on-scroll
    flat
    class="appbar-bg"
  >
    <v-row
      class="align-center mx-auto w-100 appbar-row"
      no-gutters
    >
      <!-- Left: Logo + Program Name + Workplace -->
      <v-col
        cols="auto"
        class="d-flex align-center"
      >
        <v-img
          :src="logoSrc"
          alt="logo"
          width="60"
          height="60"
          cover
        />

        <div class="ml-3 appbar-title">
          <div class="text-body-1 font-weight-medium text-white">
            {{ programName }}
          </div>
          <div class="text-body-1 font-weight-medium text-white">
            {{ subDepartment }}
          </div>
          <div class="text-caption font-weight-medium text-white text-no-wrap">
            {{ subDepartmentEn }}
          </div>
        </div>
      </v-col>

      <v-spacer />

      <!-- Center: Page title -->
      <v-col
        cols="auto"
        class="d-flex align-center"
      >
        <span class="text-h2 font-weight-semibold text-white">
          บริหารจัดการเจ้าหน้าที่ ThaID
        </span>
      </v-col>

      <v-spacer />

      <!-- Right: District / Registrar / Operator -->
      <v-col
        cols="auto"
        class="text-white text-right"
        style="line-height: 1.6;"
      >
        <div class="text-h3 font-weight-medium">
          <v-icon
            size="20"
            class="mr-1"
          >
            mdi-map-marker
          </v-icon>
          {{ district }}
        </div>
        <div class="d-flex align-center justify-end ga-3 mt-1">
          <span class="text-body-1 font-weight-medium">
            <v-icon
              size="16"
              class="mr-1"
            >
              mdi-account-circle
            </v-icon>
            {{ registrar }}
          </span>
          <v-divider
            vertical
            color="white"
            thickness="2"
            length="20"
          />
          <span class="text-body-2 font-weight-medium">
            <v-icon
              size="14"
              class="mr-1"
            >
              mdi-account
            </v-icon>
            {{ operator }}
          </span>
        </div>
      </v-col>
    </v-row>
  </v-app-bar>
</template>

<script setup lang="ts">
import { useAppBar } from "~/composables/useAppBar";

const programName = "สำนักบริหารการทะเบียน";
const subDepartment = "กรมการปกครอง";
const subDepartmentEn = "The Bureau of Registration Administration";

const { district, registrar, operator, fetchSession } = useAppBar();

const logoSrc = "/logo.png";

onMounted(() => fetchSession());
</script>

<style scoped>
.v-app-bar { padding-left: 24px; padding-right: 24px; }
.appbar-bg {
  background:
    url('/vector.png') left center / auto 90px no-repeat,
    url('/vector1.png') right center / auto 90px no-repeat,
    #FBC02D;
}
.appbar-row {
  width: 100%;
  max-width: 1872px;
}
.appbar-title {
  width: auto;
}
</style>
