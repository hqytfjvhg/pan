<template>
  <div>
    <pan-simple-header />
    <div class="office-iframe-content">
      <!-- 内联框架嵌入第三方内容，excel和word需要依靠微软 -->
      <!-- <iframe class="office-iframe" :src="showPath" frameborder="0" /> -->
      <vue-office-excel :src="src" :options="options" style="height: 90vh" />
    </div>
  </div>
</template>

<script setup>
import PanSimpleHeader from "@/components/simple-header/index.vue";
import panUtil from "@/utils/common";
import { useRoute } from "vue-router";
import { onMounted, ref } from "vue";
import VueOfficeExcel from "@vue-office/excel";
import "@vue-office/excel/lib/index.css";

// const showPath = ref("");
const src = ref("");
const route = useRoute();

const init = () => {
  let fileId = route.params.fileId;
  console.log(fileId);
  console.log(panUtil.getPreviewUrl(fileId));
  //   console.log(11111);
  // console.log(encodeURIComponent(panUtil.getPreviewUrl(fileId)));
  //   encodeURIComponent对url进行编码，将非 ASCII 字符或特殊字符转换为可以在 URL 中安全传输的形式
  // showPath.value =
  //   "https://view.officeapps.live.com/op/view.aspx?src=" +
  //   encodeURIComponent(panUtil.getPreviewUrl(fileId));
  // showPath.value = panUtil.getPreviewUrl(fileId);
  src.value = panUtil.getPreviewExcel(fileId);
};

onMounted(() => {
  init();
});
</script>

<style scoped>
.office-iframe-content {
  width: 100%;
  margin-top: 62px;
  display: block;
  text-align: center;
  height: 100%;
}

.office-iframe {
  width: 100%;
  height: 1200px;
}
</style>
