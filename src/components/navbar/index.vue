<template>
  <div class="pan-nav-content-wrapper">
    <!-- <PanAside /> -->
    <div class="pan-nav-sidebar">
      <div class="sider-img">
        <img
          src="@/assets/imgs/logo.gif"
          alt=""
          style="height: 40px; width: 40px; margin: 12px auto 32px auto"
        />
      </div>

      <!-- <el-tabs
        tab-position="left"
        class="demo-tabs"
        @tab-click="handleTabClick"
      >
        <el-tab-pane label="首页"> </el-tab-pane>
        <el-tab-pane label="应用"> </el-tab-pane>
      </el-tabs> -->

      <div class="sider-box">
        <div
          class="sider-style"
          :class="{ checked: siderActive === 'home' }"
          @click="changeSider('home')"
        >
          <img
            src="@/assets/imgs/home.png"
            alt=""
            style="height: 26px; width: 26px"
          />

          <div>首页</div>
        </div>
      </div>

      <div class="sider-box">
        <div
          class="sider-style"
          :class="{ checked: siderActive === 'apply' }"
          @click="changeSider('apply')"
        >
          <img
            src="@/assets/imgs/apply.png"
            alt=""
            style="height: 26px; width: 26px"
          />

          <div>应用</div>
        </div>
      </div>
      <div class="sider-box task-list"><pan-task-list /></div>
      <div class="sider-img img-bottom">
        <el-popover
          :width="224"
          placement="top"
          popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 20px;margin-left:18px;border-radius:10px"
        >
          <template #reference>
            <img
              src="@/assets/imgs/about.png"
              alt=""
              style="height: 40px; width: 40px"
          /></template>
          <template #default>
            <div class="popover-conent">
              <img
                src="@/assets/imgs/about.png"
                alt=""
                style="height: 64px; width: 64px; margin-bottom: 12px"
              />
              <br />

              <span>{{ username }}</span>
              <!-- <p>该用户未设置简介</p> -->
              <RouterLink to="/user"
                ><el-button>个人中心</el-button></RouterLink
              >
              <el-button @click="changePasswordDialogVisible = true"
                >修改密码</el-button
              ><br />
              <el-button @click="doExit">退出登录</el-button>
            </div>
          </template>
        </el-popover>
      </div>
    </div>
    <!-- 需要先引用过来，再用changePasswordDialogVisible来判断显示 -->
    <pan-user-info />
    <!-- <div class="pan-nav-content">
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
    </div> -->
  </div>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { useNavbarStore } from "@/stores/navbar";
import { useRoute } from "vue-router";
import { onMounted } from "vue";
import { ref } from "vue";
import PanTaskList from "@/components/task-list/index.vue";
//个人信息部分
import { useUserStore } from "@/stores/user";
import userService from "@/api/user";
import { clearToken } from "@/utils/cookie";
import { useBreadcrumbStore } from "@/stores/breadcrumb";
import { useFileStore } from "@/stores/file";
import { useTaskStore } from "@/stores/task";
import PanUserInfo from "@/components/user-info/index.vue";

const userStore = useUserStore();
const { username, changePasswordDialogVisible } = storeToRefs(userStore);
// const { setUserPaw } = userStore;
const store = useNavbarStore();
const route = useRoute();

const { active, siderActive } = storeToRefs(store);
const { change, changeSider } = store;

const breadcrumbStore = useBreadcrumbStore();
const fileStore = useFileStore();
const navbarStore = useNavbarStore();
const taskStore = useTaskStore();

const handleTabClick = (tab, event) => {
  // tab 参数包含了被点击的标签页的信息，如 name, label 等
  // 你可以根据 tab.name 来判断是哪个标签页被点击，并更新 showAllDoc 的值
  if (tab.props.label === "首页") {
    showAllDoc.value = true;
  } else if (tab.props.label === "应用") {
    showAllDoc.value = false;
  }
};

//打开修改密码的弹窗
// const changePassword = () => {
//   setUserPaw(true);
//   console.log(changePasswordDialogVisible);
// };

//退出登录
const doExit = () => {
  ElMessageBox.confirm("确定要退出登录吗?", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(() => {
    userService.exit(
      () => {
        goLogin();
      },
      (res) => {
        ElMessage.error(res.message);
      }
    );
  });
};
//清除数据
const goLogin = () => {
  clearToken();
  breadcrumbStore.clear();
  userStore.clear();
  fileStore.clear();
  navbarStore.clear();
  taskStore.clear();
  window.location.reload();
};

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

<style scoped>
.checked {
  background: rgba(132, 133, 141, 0.16);
  border-radius: 10px;
}

.checked span {
  color: rgb(37, 38, 43);
}

ul {
  list-style: none;
  padding-inline-start: 0px;
  display: block;
}

li {
  display: list-item;
  text-align: -webkit-match-parent;
  list-style: none;
}

.pan-content .pan-nav-content-wrapper {
  background-color: #fff;
  color: rgb(37, 38, 43);
}
.pan-content .pan-nav-sidebar {
  background-color: #f5f5f6;
  width: 78px;
  height: 100%;
  top: 0px;
  left: 0;
  bottom: 0;
  z-index: 9;
  position: absolute;
}
.pan-nav-sidebar .sider-img {
  text-align: center;
}
.pan-nav-sidebar .img-bottom {
  position: absolute;
  bottom: 28px;
  left: 19px;
  text-align: center;
}
/* .pan-nav-sidebar  .task-list {
  width: 60px;
  padding: 9px;
} */
.popover-conent {
  text-align: center;
}
.popover-conent span {
  font-size: 16px;
  font-weight: 700;
}
.popover-conent p {
  font-size: 12px;
  margin-top: 8px;
}
.popover-conent .el-button {
  width: 100%;
  margin-top: 12px;
}
:deep(.el-popper__arrow) {
  display: none;
}
:deep(.el-popper.is-light .el-popper__arrow::before) {
  border: none;
}

.pan-nav-sidebar .sider-box {
  display: flex;
  align-items: center;
  width: 60px;
  height: 60px;
  text-align: center;
  vertical-align: middle;
  margin: auto;
}
.pan-nav-sidebar .sider-box .sider-style {
  /* margin-top: 9px; */
  padding: 9px 0;
  width: 100%;
  /* height: 100%; */
}
.task-list {
  position: absolute;
  bottom: 80px;
  left: 23px;
}
/* :deep(.el-tabs__header .is-left) {
  width: 78px;
  margin: 0 auto;
}
:deep(.el-tabs__active-bar .is-left) {
  padding: 10px;
  border-radius: 10px;
  color: #fff;
} */
/* :deep(.el-tabs__active-bar) {
  background-color: transparent;
} */
/* :deep(.el-tabs__content) {
  width: 200px;
} */
/* :deep(.el-tabs__active-bar .is-left) {
  width: 0;
} */

/* .pan-content .pan-nav-content-wrapper .pan-nav-content {
  width: 170px;
  height: 100%;
  top: 62px;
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
} */
</style>
