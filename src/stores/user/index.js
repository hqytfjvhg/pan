import { ref, reactive } from "vue";
import { defineStore } from "pinia";

export const useUserStore = defineStore("user", () => {
  const username = ref("");
  const changePasswordDialogVisible = ref(false);
  // const userInfo = reactive({
  //   token: "",
  //   bindEmail: null,
  //   question: "",
  //   email: "",
  // });

  function setUsername(newUsername) {
    username.value = newUsername;
  }
  function setUserPaw(newUserPaw) {
    changePasswordDialogVisible.value = newUserPaw;
  }
  // function setUserInfo(newUserInfo) {
  //   Object.keys(newUserInfo).forEach((key) => {
  //     userInfo[key] = newUserInfo[key];
  //   });
  // }

  function clear() {
    username.value = "";
  }

  return {
    username,
    changePasswordDialogVisible,
    // userInfo,
    setUsername,
    setUserPaw,
    clear,
    // setUserInfo,
  };
});
