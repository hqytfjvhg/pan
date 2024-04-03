<template>
  <div class="download-identify-button-content">
    <el-button
      v-if="roundFlag"
      type="primary"
      :size="size"
      round
      @click="downloadFile"
      :loading="loading"
    >
      下载
      <el-icon class="el-icon--right">
        <Download />
      </el-icon>
    </el-button>
    <!-- <el-button v-if="circleFlag" icon="Download" type="info" :size="size" circle @click="downloadFile"
                   :loading="loading"></el-button> -->
    <div v-if="circleFlag" @click="downloadFile(true)" :loading="loading">
      下载到本地
    </div>
    <div v-if="circleFlag" @click="downloadFile(false)" :loading="loading">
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

import { ref } from "vue";
// import { ElMessage } from "element-plus";
import { useFileStore } from "@/stores/file";
import { storeToRefs } from "pinia";
import panUtil from "@/utils/common";
import { getToken } from "@/utils/cookie";

const fileStore = useFileStore();
const { multipleSelection } = storeToRefs(fileStore);

const downloadFile = (boolean) => {
  if (boolean) {
    download(props.item);
  }
};

const download = (item) => {
  let url =
      panUtil.getUrlPrefix() +
      "/file/download?fileId=" +
      panUtil.handleId(item.fileId) +
      "&authorization=" +
      getToken(),
    filename = item.filename,
    link = document.createElement("a");
  link.style.display = "none";
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
</script>

<style lang="scss" scoped></style>
