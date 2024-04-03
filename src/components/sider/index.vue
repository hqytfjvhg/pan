<template>
  <div class="pan-nav-content-wrapper">
    <div class="pan-nav-content">
      <ul class="pan-nav-file" v-if="siderActive === 'home'">
        <li class="pan-nav-file-all">
          <a
            @click="change('Files')"
            :class="{ checked: active === 'Files' }"
            href="javascript:void(0);"
          >
            <span class="text">
              <el-icon class="icon" :size="18"><Files /></el-icon>
              <span>全部文件</span>
            </span>
          </a>
        </li>
        <li class="pan-nav-file-pic">
          <a
            @click="change('Imgs')"
            :class="{ checked: active === 'Imgs' }"
            href="javascript:void(0);"
          >
            <span class="text">
              <el-icon class="icon" :size="18"><Picture /></el-icon>
              <span>图片</span>
            </span>
          </a>
        </li>
        <li class="pan-nav-file-doc">
          <a
            @click="change('Docs')"
            :class="{ checked: active === 'Docs' }"
            href="javascript:void(0);"
          >
            <span class="text">
              <el-icon class="icon" :size="18"><Document /></el-icon>
              <span>文档</span>
            </span>
          </a>
        </li>
        <li class="pan-nav-file-video">
          <a
            @click="change('Videos')"
            :class="{ checked: active === 'Videos' }"
            href="javascript:void(0);"
          >
            <span class="text">
              <el-icon class="icon" :size="18"><VideoPlay /></el-icon>
              <span>视频</span>
            </span>
          </a>
        </li>
        <li class="pan-nav-file-music">
          <a
            @click="change('Musics')"
            :class="{ checked: active === 'Musics' }"
            href="javascript:void(0);"
          >
            <span class="text">
              <el-icon class="icon" :size="18"><Headset /></el-icon>
              <span>音乐</span>
            </span>
          </a>
        </li>
      </ul>
      <ul class="pan-nav-share" v-if="siderActive === 'apply'">
        <li class="pan-nav-share-li">
          <a
            @click="change('Shares')"
            :class="{ checked: active === 'Shares' }"
            href="javascript:void(0);"
          >
            <span class="text">
              <el-icon class="icon" :size="16"><Share /></el-icon>
              <span>我的分享</span>
            </span>
          </a>
        </li>
      </ul>
      <ul class="pan-nav-recycle" v-if="siderActive === 'apply'">
        <li class="pan-nav-recycle-li">
          <!-- 如果active等于recycle,就增加checked的类名 -->
          <a
            @click="change('Recycles')"
            :class="{ checked: active === 'Recycles' }"
            href="javascript:void(0);"
          >
            <span class="text">
              <el-icon class="icon" :size="16"><Delete /></el-icon>
              <span>回收站</span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { useNavbarStore } from "@/stores/navbar";
import { useRoute } from "vue-router";
import { onMounted } from "vue";

const store = useNavbarStore();
const route = useRoute();

const { active, siderActive } = storeToRefs(store);
const { change, changeSider } = store;

onMounted(() => {
  let name = route.name;
  if (name === "Index") {
    change("Files");
  } else {
    //当前点击的路由的名字,然后进行跳转
    change(name);
  }
  // console.log(active.value);
});
</script>

<style>
.checked {
  background: rgba(132, 133, 141, 0.16);
  border-radius: 10px;
}

.checked span {
  color: rgb(37, 38, 43);
}
.pan-content .pan-nav-content-wrapper .pan-nav-content {
  width: 170px;
  height: 100%;
  top: 0px;
  left: 78px;
  bottom: 0;
  z-index: 9;
  position: absolute;
  color: rgb(37, 38, 43);
  background-color: #fff;
  border-right: 1px solid #f5f7fa;
  padding-top: 24px;
}

.pan-content .pan-nav-content-wrapper .pan-nav-content ul a {
  width: 140px;
  height: 40px;
  line-height: 40px;
  display: block;
  position: relative;
  margin-bottom: 8px;
  /* padding: 0 0 0 15px; */
  font-size: 14px;
  text-decoration: none;
  zoom: 1;
  margin: auto;
}

.pan-content .pan-nav-content-wrapper .pan-nav-content ul .icon {
  font-size: 16px;
  position: absolute;
  top: 11px;
  left: 10px;
  cursor: pointer;
}

.pan-content .pan-nav-content-wrapper .pan-nav-content ul .text {
  color: rgb(37, 38, 43);
  font-weight: bold;
  font-size: 14px;
  cursor: pointer;
  height: 38px;
  line-height: 38px;
  position: relative;
  display: block;
  width: 115px;
  padding-left: 45px;
}
</style>
