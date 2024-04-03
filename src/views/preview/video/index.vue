/** * Created by rubin on 2020/7/5. */

<template>
  <div>
    <pan-simple-header />
    <div class="pan-video-content">
      <div class="video-name-content">
        <p class="video-name">{{ videoName }}</p>
      </div>
      <!-- 分割线 -->
      <el-divider></el-divider>
      <el-row>
        <el-col :span="18">
          <!--视频播放容器-->
          <div class="video-content">
            <!-- 原生的视频播放组件，加载完自动播放，按钮显示 -->
            <video
              id="r_pan_video_player"
              :src="videoShowPath"
              autoplay="true"
              controls="true"
            />
          </div>
        </el-col>
        <el-col :span="6">
          <div class="video-list-content">
            <!-- 默认选中当前的文件 -->
            <el-menu
              class="video-list"
              :default-active="activeIndex"
              @select="selectVideo"
            >
              <el-menu-item
                v-for="(item, index) in videoList"
                :key="index"
                :index="item.fileId"
              >
                <i class="fa fa-video-camera"></i>
                <span slot="title">{{ item.filename }}</span>
              </el-menu-item>
            </el-menu>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import PanSimpleHeader from "@/components/simple-header/index.vue";
import fileService from "@/api/file";
import panUtil from "@/utils/common";
import { useRoute } from "vue-router";
import { onMounted, ref } from "vue";
import { ElMessage } from "element-plus";

const route = useRoute();
const videoName = ref("");
const videoList = ref([]);
const videoShowPath = ref("");
const activeIndex = ref("0");

//解析视频列表的数据
const renderVideoList = (dataList) => {
  videoList.value = new Array();
  dataList.forEach((item, index) => {
    console.log(item);
    //截取文件名，不要后面的.mp4，从0到最后一个.
    item.filename = item.filename.substring(0, item.filename.lastIndexOf("."));
    //文件名显示16个字
    if (item.filename.length > 15) {
      item.filename = item.filename.substring(0, 16) + "...";
    }
    //显示当前点击播放的文件名
    if (item.fileId === route.params.fileId) {
      videoName.value = item.filename;
      videoShowPath.value = panUtil.getPreviewUrl(item.fileId);
    }
    //视频列表
    videoList.value.push(item);
  });
  activeIndex.value = route.params.fileId;
};

//找当前播放视频的下一条
const selectNext = () => {
  let i = "",
    currentFileId = activeIndex.value;
  videoList.value.some((item, index) => {
    if (item.fileId === currentFileId) {
      i = index;
      return true;
    }
  });
  //已经是最后了直接返回
  if (i === videoList.value.length - 1) {
    return;
  }
  //当前索引+1
  let item = videoList.value[++i];
  videoName.value = item.filename;
  videoShowPath.value = panUtil.getPreviewUrl(item.fileId);
  activeIndex.value = item.fileId;
};

//点击文件列表其他的视频,index是文件ID
const selectVideo = (index) => {
  // console.log(index);
  activeIndex.value = index;
  videoList.value.some((item) => {
    if (item.fileId === index) {
      videoName.value = item.filename;
      videoShowPath.value = panUtil.getPreviewUrl(item.fileId);
      return true;
    }
  });
};

//监听视频是否播放完毕，完毕了调用下一条视频
const listenVideoPlayer = () => {
  document.getElementById("r_pan_video_player").addEventListener(
    "ended",
    () => {
      selectNext();
    },
    false
  );
};

const init = () => {
  //请求视频列表
  fileService.list(
    {
      parentId: route.params.parentId,
      fileTypes: "9",
    },
    function (res) {
      if (res.code === 0) {
        renderVideoList(res.data);
        listenVideoPlayer();
      } else {
        ElMessage.error(res.message);
      }
    },
    function (err) {
      ElMessage.error(err);
    }
  );
};

onMounted(() => {
  init();
});
</script>

<style scoped>
.pan-video-content {
  width: 100%;
  margin-top: 62px;
  display: block;
}

.pan-video-content .video-name-content {
  display: block;
  width: 100%;
  text-align: center;
  padding: 10px 0 0 0;
}

.pan-video-content .video-name-content .video-name {
  color: #409eff;
  font-size: 35px;
  font-weight: bold;
  font-family: "Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", "微软雅黑", Arial, sans-serif;
}

.pan-video-content .video-content {
  width: 100%;
  height: 100px;
  display: block;
  text-align: center;
}

.pan-video-content .video-content #r_pan_video_player {
  display: inline-block;
  width: 100%;
  height: 500px;
  line-height: 500px;
}

.pan-video-content .video-list-content {
  display: block;
  margin: 0 auto;
  width: 250px;
  height: 500px;
  line-height: 500px;
  overflow: hidden;
}

.pan-video-content .video-list-content .video-list {
  width: 100%;
  height: 100%;
  overflow: scroll;
}

.pan-video-content .video-list i {
  margin-right: 15px;
}
</style>
