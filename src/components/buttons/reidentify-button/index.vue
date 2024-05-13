<template>
  <div>
    <div v-if="roundFlag" @click="reidentify" :loading="loading">
      下载到邮箱
    </div>
    <div v-if="circleFlag" @click="reidentify" :loading="loading">
      下载到邮箱
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  roundFlag: Boolean,
  circleFlag: Boolean,
  size: String,
  item: Object,
});
import fileService from "@/api/file";
import { ElMessage } from "element-plus";

const reidentify = () => {
  fileService.downVoiceToEamil(
    {
      encFileId: props.item.fileId,
      realFileId: props.item.realFileId,
    },
    (res) => {
      ElMessage.success("发送成功，请注意查收邮箱");
    },
    (res) => {
      ElMessage.error(res.message);
    }
  );
};
</script>

<style lang="scss" scoped></style>
