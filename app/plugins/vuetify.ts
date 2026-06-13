import "@mdi/font/css/materialdesignicons.css";

import "vuetify/styles";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

// Thai locale messages for Vuetify components (only used entries)
const th = {
  noDataText: "ไม่มีข้อมูล",
  open: "เปิด",
  close: "ปิด",
  input: {
    clear: "ล้างข้อมูล",
  },
  dataIterator: {
    noResultsText: "ไม่พบข้อมูลที่ตรงกัน",
    loadingText: "กำลังโหลดข้อมูล...",
  },
  dataTable: {
    itemsPerPageText: "แถวต่อหน้า:",
    sortBy: "เรียงตาม",
  },
  dataFooter: {
    itemsPerPageText: "รายการต่อหน้า:",
    itemsPerPageAll: "ทั้งหมด",
    nextPage: "หน้าถัดไป",
    prevPage: "หน้าก่อนหน้า",
    firstPage: "หน้าแรก",
    lastPage: "หน้าสุดท้าย",
    pageText: "{0}-{1} จาก {2}",
  },
};

export default defineNuxtPlugin((_nuxtApp) => {
  const vuetify = createVuetify({
    components,
    directives,
    icons: {
      defaultSet: "mdi",
    },
    theme: {
      defaultTheme: "light",
      themes: {
        light: {
          colors: {
            primary: "#FBC02D",
            secondary: "rgba(237, 231, 246, 1)",
            accent: "#82B1FF",
            error: "#FF5252",
            info: "#2196F3",
            success: "#4CAF50",
            warning: "#FFC107",
          },
        },
      },
    },
    locale: {
      locale: "th",
      fallback: "en",
      messages: { th },
    },
    defaults: {
      VBtn: {
        variant: "flat",
      },
      VCard: {
        flat: true,
      },
      VRadio: {
        ripple: false,
        density: "comfortable",
      },
      VTextField: {
        variant: "outlined",
        density: "comfortable",
        hideDetails: "auto",
        clearable: true,
        rounded: "lg",
        bgColor: "white",
        color: "#BDBDBD",
        hideSpinButtons: true,
      },
      VSelect: {
        variant: "outlined",
        density: "comfortable",
        hideDetails: "auto",
        rounded: "lg",
        bgColor: "white",
        color: "#BDBDBD",
      },
      VRadioGroup: {
        inline: true,
        hideDetails: true,
      },
    },
  });

  _nuxtApp.vueApp.use(vuetify);
});
