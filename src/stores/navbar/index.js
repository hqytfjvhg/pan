import { ref } from "vue";
import { useRouter } from "vue-router";
import { defineStore } from "pinia";

export const useNavbarStore = defineStore("navbar", () => {
  const router = useRouter();

  const active = ref("Files");
  const siderActive = ref("home"); //切换首页和应用显示的内容
  // const showAllDoc=ref(true) //判断显示首页还是应用

  //切换文件类型并跳转
  function change(newActive) {
    active.value = newActive;
    router.push({ name: newActive });
  }
  //切换侧边首页和应用
  function changeSider(newValue) {
    siderActive.value = newValue;
  }

  function clear() {
    active.value = "Files";
  }

  return { active, siderActive, change, changeSider, clear };
});
