<template>
  <div>
    <pan-simple-header />
    <div class="office-iframe-content">
      <!-- excel和word都共用这个页面 -->
      <!-- 内联框架嵌入第三方内容，excel和word需要依靠微软 -->
      <!-- <iframe class="office-iframe" :src="showPath" frameborder="0" /> -->
      <div v-if="Number(fileType) === 3">
        <vue-office-excel :src="src" :options="options" style="height: 90vh" />
      </div>
      <div v-if="Number(fileType) === 4">
        <vue-office-docx :src="src" :options="options" style="height: 90vh" />
      </div>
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
import VueOfficeDocx from "@vue-office/docx";
//引入相关样式
import "@vue-office/docx/lib/index.css";

// const showPath = ref("");
const src = ref("");
const route = useRoute();
const fileType = ref("");

const init = () => {
  let fileId = route.params.fileId;
  fileType.value = route.query.fileType;
  // console.log(route.query);
  // console.log("文件类型", fileType.value);
  // console.log("文件Id", fileId);
  // console.log(panUtil.getPreviewUrl(fileId));

  // showPath.value =
  //   "https://view.officeapps.live.com/op/view.aspx?src=" +
  //   encodeURIComponent(panUtil.getPreviewUrl(fileId));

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
