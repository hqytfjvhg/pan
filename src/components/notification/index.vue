<template>
  <div></div>
</template>

<script setup>
import { ElNotification } from "element-plus";
import { getUserInfo } from "@/utils/cookie";
import { onMounted } from "vue";

const cookieUserInfo = getUserInfo();

const bindEmail = cookieUserInfo?.bindEmail;

const openNotification = () => {
  ElNotification({
    title: "通知",
    message: "邮箱暂未绑定，请先绑定邮箱。",
    duration: 0,
    type: "warning",
  });
};

onMounted(() => {
  if (!bindEmail) {
    openNotification();
  }
});
</script>

<style lang="scss" scoped></style>
