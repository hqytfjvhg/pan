<template>
  <div class="pan-main-file-list-content">
    <el-table
      v-loading="tableLoading"
      ref="tableRef"
      :data="fileList"
      :height="tableHeight"
      tooltip-effect="light"
      @selection-change="handleSelectionChange"
      @cell-mouse-enter="showOperation"
      @cell-mouse-leave="hiddenOperation"
      @row-contextmenu="handleCellContextmenu"
      :row-style="rowStyle"
    >
      <el-table-column type="selection" width="55"> </el-table-column>
      <el-table-column
        label="文件名"
        prop="filename"
        sortable
        show-overflow-tooltip
      >
        <template #default="scope">
          <!-- 根据不同文件显示图标、文件名，点击文件获取当前行的文件类型从而判断是新开页面还是直接预览 -->
          <div @click="clickFilename(scope.row)" class="file-name-content">
            <!-- <i
              :class="getFileFontElement(scope.row.fileType)"
              style="margin-right: 15px; font-size: 20px; cursor: pointer"
            /> -->
            <div>
              <img
                :src="getFileFontElement(scope.row.fileType)"
                alt=""
                style="width: 28px; height: 28px; margin-right: 15px"
              />
              <span style="cursor: pointer">{{ scope.row.filename }}</span>
            </div>
          </div>
          <!-- 鼠标放上去显示操作列 -->
          <div class="file-operation-content">
            <first-identify-button
              size="small"
              circle-flag
              :item="scope.row"
              v-if="scope.row.download !== 0"
            />
            <download-voice-button
              size="small"
              circle-flag
              :item="scope.row"
              v-if="scope.row.download == 1"
            />
            <el-dropdown ref="dropdownRef" trigger="click">
              <span class="el-dropdown-link">
                <!-- <el-icon><MoreFilled /></el-icon> -->
                <el-button type="primary" size="small" round>更多</el-button>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item>
                    <download-button size="small" circle-flag :item="scope.row"
                  /></el-dropdown-item>
                  <el-dropdown-item>
                    <share-button size="small" circle-flag :item="scope.row"
                  /></el-dropdown-item>
                  <!-- <el-dropdown-item disabled>音视频识别模块</el-dropdown-item>
                  <el-dropdown-item>
                    <DownloadIdentifyButton
                      size="small"
                      circle-flag
                      :item="scope.row"
                    />
                  </el-dropdown-item> -->
                  <el-dropdown-item divided>
                    <rename-button size="small" circle-flag :item="scope.row" />
                  </el-dropdown-item>
                  <el-dropdown-item>
                    <copy-button size="small" circle-flag :item="scope.row"
                  /></el-dropdown-item>
                  <el-dropdown-item
                    ><transfer-button
                      size="small"
                      circle-flag
                      :item="scope.row"
                    />
                  </el-dropdown-item>
                  <!-- <el-dropdown-item divided v-if="scope.row.download !== 0">
                    <first-identify-button
                      size="small"
                      circle-flag
                      :item="scope.row"
                    />
                  </el-dropdown-item> -->
                  <el-dropdown-item v-if="scope.row.download == 1" divided>
                    <reidentify-button
                      size="small"
                      circle-flag
                      :item="scope.row"
                    />
                  </el-dropdown-item>
                  <!-- <el-dropdown-item v-if="scope.row.download == 1">
                    <download-voice-button
                      size="small"
                      circle-flag
                      :item="scope.row"
                    />
                  </el-dropdown-item> -->
                  <el-dropdown-item divided>
                    <delete-button size="small" circle-flag :item="scope.row"
                  /></el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <!-- 隐藏的下拉菜单，通过v-show控制其显示 -->
            <el-dropdown
              ref="contextMenu"
              trigger="contextmenu"
              v-if="contextMenuVisible"
              @command="handleCommand"
              @visible-change="open"
            >
              <span class="el-dropdown-link">
                <el-icon class="el-icon--right">
                  <arrow-down />
                </el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="edit">编辑</el-dropdown-item>
                  <el-dropdown-item command="delete">删除</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <!-- <el-tooltip
              class="item"
              effect="light"
              content="下载"
              placement="top"
            >
              <download-button size="small" circle-flag :item="scope.row" />
            </el-tooltip>
            <el-tooltip
              class="item"
              effect="light"
              content="重命名"
              placement="top"
            >
              <rename-button size="small" circle-flag :item="scope.row" />
            </el-tooltip>
            <el-tooltip
              class="item"
              effect="light"
              content="删除"
              placement="top"
            >
              <delete-button size="small" circle-flag :item="scope.row" />
            </el-tooltip>
            <el-tooltip
              class="item"
              effect="light"
              content="分享"
              placement="top"
            >
              <share-button size="small" circle-flag :item="scope.row" />
            </el-tooltip>
            <el-tooltip
              class="item"
              effect="light"
              content="复制到"
              placement="top"
            >
              <copy-button size="small" circle-flag :item="scope.row" />
            </el-tooltip>
            <el-tooltip
              class="item"
              effect="light"
              content="移动到"
              placement="top"
            >
              <transfer-button size="small" circle-flag :item="scope.row" />
            </el-tooltip> -->
          </div>
        </template>
      </el-table-column>
      <!-- 当搜索才出现 -->
      <el-table-column
        v-if="searchFlag"
        prop="parentFilename"
        label="位置"
        align="center"
      >
        <template #default="scope">
          <el-link @click="goInFolder(scope.row.parentId)" type="primary"
            >{{ scope.row.parentFilename }}
          </el-link>
        </template>
      </el-table-column>
      <el-table-column
        prop="fileSizeDesc"
        sortable
        label="大小"
        align="center"
        width="150px"
      >
      </el-table-column>
      <el-table-column
        prop="updateTime"
        sortable
        align="center"
        label="修改日期"
        width="250"
      >
      </el-table-column>
    </el-table>
    <div class="upload">
      <el-dropdown trigger="click">
        <el-button
          type="primary"
          circle
          style="font-size: 30px; width: 60px; height: 60px"
          ><el-icon><Plus /></el-icon
        ></el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              ><img
                src="@/assets/imgs/upload.png"
                style="width: 20px; height: 20px; margin-right: 10px"
              />
              <upload-button size="default" circle-flag />
            </el-dropdown-item>
            <el-dropdown-item
              ><img
                src="@/assets/imgs/newDoc.png"
                alt=""
                style="width: 20px; height: 20px; margin-right: 10px"
              />
              <create-folder-button size="default" circle-flag />
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import DownloadButton from "@/components/buttons/download-button/index.vue";
import DeleteButton from "@/components/buttons/delete-button/index.vue";
import RenameButton from "@/components/buttons/rename-button/index.vue";
import CopyButton from "@/components/buttons/copy-button/index.vue";
import TransferButton from "@/components/buttons/transfer-button/index.vue";
import ShareButton from "@/components/buttons/share-button/index.vue";
import UploadButton from "@/components/buttons/upload-button/index.vue";
import CreateFolderButton from "@/components/buttons/create-folder-button/index.vue";

import FirstIdentifyButton from "@/components/buttons/first-identify-button/index.vue";
import ReidentifyButton from "@/components/buttons/reidentify-button/index.vue";
import DownloadVoiceButton from "@/components/buttons/download-voice-button/index.vue";

import fileService from "@/api/file";
import panUtil from "@/utils/common";
import { onMounted, ref } from "vue";
//这里引入了就能直接使用file return的函数和数据
import { useFileStore } from "@/stores/file";
import { useBreadcrumbStore } from "@/stores/breadcrumb";
import { storeToRefs } from "pinia";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import ImageViewer from "@luohc92/vue3-image-viewer";
import "@luohc92/vue3-image-viewer/dist/style.css";
// import  { DropdownInstance } from "element-plus"

const router = useRouter();

const fileStore = useFileStore();
const breadcrumbStore = useBreadcrumbStore();

const { fileList, tableLoading, searchFlag, multipleSelection } =
  storeToRefs(fileStore);

const tableHeight = ref(window.innerHeight - 150);
// console.log("表格宽度", tableHeight.value);

//表格多选
const handleSelectionChange = (multipleSelection) => {
  fileStore.setMultipleSelection(multipleSelection);
};
//表格选中当前行的背景颜色
const rowStyle = ({ row }) => {
  if (multipleSelection && multipleSelection._rawValue.length > 0) {
    if (multipleSelection._rawValue[0].realFileId === row.realFileId) {
      return { "background-color": "rgba(99, 125, 255, 0.12)" };
    }
  }
  return {};
};
const tableRef = ref(null);
const contextMenuVisible = ref(false);
const contextMenu = ref(null);
// 表格右键;
const handleCellContextmenu = (row, column, event) => {
  console.log(row, column, event);
  // contextMenuVisible.value = true;
  event.preventDefault(); // 阻止默认的右键菜单
  open();
  // const menuPosition = {
  //   x: event.clientX,
  //   y: event.clientY,
  // };
  // this.$refs.contextMenu.updatePopperOptions({
  //   gpuAcceleration: false,
  //   placement: "right-start",
  //   modifiers: [{ name: "offset", options: { offset: [0, 10] } }],
  // });
  // this.$refs.contextMenu.showPopper();
  // document.oncontextmenu = false;
  // dropdownVisible.value = true;
};
const handleCommand = (command) => {
  console.log(`执行了命令: ${command}`);
  contextMenuVisible.value = false; // 处理完命令后隐藏下拉菜单
};
const open = () => {
  contextMenu.value.handleOpen();
  contextMenuVisible.value = true;
  return true;
};

//鼠标移入当前行
const showOperation = (row, column, cell, event) => {
  panUtil.showOperation(cell);
};
//鼠标移除
const hiddenOperation = (row, column, cell, event) => {
  panUtil.hiddenOperation(cell);
};

//打开文件位置
const goInFolder = (fileId) => {
  fileService.getBreadcrumbs(
    {
      fileId: fileId,
    },
    (res) => {
      fileStore.setSearchFlag(false);
      breadcrumbStore.clear();
      breadcrumbStore.reset(res.data);
      fileStore.setParentId(fileId);
      //请求文件数据
      fileStore.loadFileList();
    },
    (res) => {
      ElMessage.error(res.message);
    }
  );
};

//打开新的页面
const openNewPage = (path, name, params, query) => {
  const { href } = router.resolve({
    path: path,
    name: name,
    params: params,
    query: query,
  });
  // console.log(href);
  window.open(href, "_blank");
};
//文档,换了第三方库，需要判断是word还是excel，跳转传参把文件类型传上
const showOffice = (row) => {
  // console.log(1111);
  // console.log(row);
  openNewPage(
    "/preview/office",
    "PreviewOffice",
    {
      fileId: panUtil.handleId(row.fileId),
    },
    { fileType: row.fileType }
  );
  // openNewPage("/preview", "PreviewOffice", {
  //   fileId: panUtil.handleId(row.fileId),
  // });
};

const showIframe = (row) => {
  openNewPage("/preview/iframe", "PreviewIframe", {
    fileId: panUtil.handleId(row.fileId),
  });
};

//图片
const showImg = (row) => {
  // console.log(fileList);
  let imgs = new Array();
  let imgIndex = 0;
  //循环显示所有图片
  for (let i = 0, iLength = fileList.value.length; i < iLength; ++i) {
    if (fileList.value[i].fileType === 7) {
      //把所有图片的请求地址push进imgs,当遇到点击的当前行，总是最后一个，所以是imgs.length-1
      imgs.push(panUtil.getPreviewUrl(fileList.value[i].fileId));
      if (fileList.value[i].fileId === row.fileId) {
        imgIndex = imgs.length - 1;
        // console.log(imgIndex, imgs.length - 1);
      }
    }
  }
  //预览图片
  ImageViewer({
    images: imgs,
    curIndex: imgIndex,
    zIndex: 2000,
    showDownload: false, //是否显示下载按钮
    showThumbnail: true, //是否显示缩略图
    handlePosition: "bottom",
    maskBgColor: "rgba(0,0,0,0.7)",
    onClose: () => {},
  });
};

//音乐
const showMusic = (row) => {
  openNewPage("/preview/music", "PreviewMusic", {
    fileId: panUtil.handleId(row.fileId),
    parentId: panUtil.handleId(row.parentId),
  });
};
//视频
const showVideo = (row) => {
  openNewPage("/preview/video", "PreviewVideo", {
    fileId: panUtil.handleId(row.fileId),
    parentId: panUtil.handleId(row.parentId),
  });
};

const showCode = (row) => {
  openNewPage(
    "/preview/code",
    "PreviewCode",
    {
      fileId: panUtil.handleId(row.fileId),
    },
    {
      filename: row.filename,
    }
  );
};

const getFileFontElement = (type) => {
  // return import(
  //   /* @vite-ignore */ `@/assets/imgs/${panUtil.getFileFontElement(type)}`
  // );
  return panUtil.getFileFontElement(type);
};

//判断文件类型
const clickFilename = (row) => {
  switch (row.fileType) {
    case 0:
      goInFolder(row.fileId);
      break;
    //3是excel文件，4是word文件，10是ppt，都执行了showOffice函数，无法预览
    case 3:
    case 4:
    case 10:
      showOffice(row);
      break;
    case 5:
    case 6:
      showIframe(row);
      break;
    case 7:
      showImg(row);
      break;
    case 8:
      showMusic(row);
      break;
    case 9:
      showVideo(row);
      break;
    case 11:
      showCode(row);
    default:
      break;
  }
};

onMounted(() => {
  fileStore.setMultipleSelection(new Array());
  // console.log(fileList);
});
</script>

<style scoped>
.pan-main-file-list-content {
  width: 100%;
  height: 100%;
  margin-top: 20px;
  padding: 0 10px;
}
.file-name-content {
  width: fit-content;
}
.file-operation-content {
  display: none;
  width: 250px;
  position: absolute;
  right: 0px;
  top: 20%;
  align-items: center;
  justify-content: space-around;
}
.upload {
  position: fixed;
  bottom: 50px;
  right: 50px;
  z-index: 8;
}
:deep(.el-checkbox__inner) {
  border-radius: 50%;
}
:deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
  background-color: #637dff;
  border-color: #637dff;
  border-radius: 50%;
}
:deep(.el-checkbox__input.is-indeterminate .el-checkbox__inner) {
  background-color: #637dff;
  border-color: #637dff;
  border-radius: 50%;
}
:deep(.el-table__body tr.current-row > td.el-table__cell) {
  background-color: rgba(99, 125, 255, 0.12);
}
</style>
