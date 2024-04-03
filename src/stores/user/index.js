import { ref } from "vue";
import { defineStore } from "pinia";

export const useUserStore = defineStore("user", () => {
  const username = ref("");
  const changePasswordDialogVisible = ref(false);

  function setUsername(newUsername) {
    username.value = newUsername;
  }

  function clear() {
    username.value = "";
  }

  return { username, changePasswordDialogVisible, setUsername, clear };
});
