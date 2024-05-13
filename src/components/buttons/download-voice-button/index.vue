<template>
  <div>
    <div v-if="roundFlag" @click="downloadVoice" :loading="loading">
      下载识别结果
    </div>
    <el-button
      type="primary"
      size="small"
      round
      v-if="circleFlag"
      @click="downloadVoice"
      :loading="loading"
    >
      下载识别结果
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

const downloadVoice = () => {
  fileService.downVoice(
    {
      encFileId: props.item.fileId,
      realFileId: props.item.realFileId,
      //   forcedRefresh: false,
    },
    (res) => {
      console.log(res);
      //   let url = window.URL.createObjectURL(new Blob([res.data]));
      //   let link = document.createElement("a");
      //   link.href = url;
      //   link.setAttribute("download", props.item.filename + ".txt");
      //   document.body.appendChild(link);
      //   link.click();
      //   document.body.removeChild(link);
    },
    (res) => {
      console.log(res);
      //   ElMessage.error(res.message);
      let url = window.URL.createObjectURL(new Blob([res]));
      let link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", props.item.filename + "下载识别结果.txt");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  );
};

//直接下载到本地
// const doDownload = (item) => {
//   let url =
//       panUtil.getUrlPrefix() +
//       "/file/download?fileId=" +
//       panUtil.handleId(item.fileId) +
//       "&authorization=" +
//       getToken(),
//     filename = item.filename,
//     link = document.createElement("a");
//   link.style.display = "none";
//   link.href = url;
//   link.setAttribute("download", filename);
//   document.body.appendChild(link);
//   link.click();
//   document.body.removeChild(link);
// };
</script>

<style lang="scss" scoped></style>
