<template>
  <div class="identify-content">
    <div v-if="roundFlag" @click="firstIdentify" :loading="loading">识别</div>
    <el-button
      type="primary"
      size="small"
      round
      v-if="circleFlag"
      @click="firstIdentify"
      :loading="loading"
    >
      {{ item.download === 2 ? "" : "重新" }}识别
    </el-button>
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
import { useFileStore } from "@/stores/file";

const fileStore = useFileStore();

const firstIdentify = () => {
  console.log(props.item);
  fileService.firstIdentify(
    {
      encFileId: props.item.fileId,
      realFileId: props.item.realFileId,
      forcedRefresh: true,
    },
    (res) => {
      ElMessage.success("正在准备识别，请注意查收邮箱");
      fileStore.loadFileList();
    },
    (res) => {
      ElMessage.error(res.message);
    }
  );
};
</script>

<style lang="scss" scoped></style>
