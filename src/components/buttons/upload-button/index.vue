<template>
  <div class="upload-button-content">
    <!-- <div id="upload-content" class="upload-content">
      <el-button type="primary">上传</el-button>
    </div> -->
    <!-- <el-upload
      v-model:file-list="fileList"
      id="upload-content"
      class="upload-demo"
      action=""
      multiple
      :on-preview="handlePreview"
      :on-remove="handleRemove"
      :before-remove="beforeRemove"
      :limit="3"
      :on-exceed="handleExceed"
    >
      <el-button type="primary" >上传</el-button>
    </el-upload> -->
    <!-- <el-button
      v-if="roundFlag"
      type="primary"
      id="uploadButton"
      :size="size"
      round
      @click="uploadDialogVisible = true"
    >
      上传
      <el-icon class="el-icon--right">
        <Upload />
      </el-icon>
    </el-button> -->

    <!-- <el-button
      v-if="circleFlag"
      icon="Upload"
      size="size"
      id="uploadButton"
      circle
    ></el-button> -->
    <div v-if="roundFlag" @click="uploadDialogVisible = true">
      上传
      <el-icon class="el-icon--right">
        <Upload />
      </el-icon>
    </div>
    <div
      v-if="circleFlag"
      id="uploadButton"
      @click="uploadDialogVisible = true"
    >
      上传文件
    </div>
    <div>
      <el-dialog
        title="文件上传"
        v-model="uploadDialogVisible"
        width="40%"
        :modal="false"
        append-to-body
        @opened="rebindUploader"
        center
      >
        <div class="upload-content" id="upload-content">
          <div class="drag-content">
            <div class="drag-icon-content">
              <el-icon size="7em" color="#DCDFE6" class="el-icon--upload">
                <upload-filled />
              </el-icon>
            </div>
            <div class="drag-text-content">
              <el-link :underline="false" type="info"
                >将文件拖到此处,或</el-link
              >
              <el-link :underline="false" type="primary">点击上传</el-link>
            </div>
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  roundFlag: Boolean,
  circleFlag: Boolean,
  size: String,
});

import { onMounted, ref } from "vue";
import Uploader from "simple-uploader.js";
import { getToken } from "@/utils/cookie";
import panUtil from "@/utils/common";
import { MD5 } from "@/utils/md5";
import fileService from "@/api/file";
import { ElMessage } from "element-plus";
import { useFileStore } from "@/stores/file";
import { useTaskStore } from "@/stores/task";
import { storeToRefs } from "pinia";

const fileStore = useFileStore();
const taskStore = useTaskStore(); //上传文件列表

const { paramParentId } = storeToRefs(fileStore);

const uploadDialogVisible = ref(false);

// 详细文档地址：https://github.com/simple-uploader/Uploader/blob/develop/README_zh-CN.md#%E9%85%8D%E7%BD%AE
//上传文件的参数
const fileOptions = {
  target: function (file, chunk) {
    if (panUtil.getChunkUploadSwitch()) {
      //文件切片上传
      return panUtil.getUrlPrefix() + "/file/chunk-upload";
    }
    //文件直接上传
    return panUtil.getUrlPrefix() + "/file/upload";
  },
  singleFile: false,
  chunkSize: panUtil.getChunkSize(), //分片大小
  testChunks: panUtil.getChunkUploadSwitch(),
  forceChunkSize: false,
  simultaneousUploads: 3,
  fileParameterName: "file",
  query: function (file, chunk) {
    return {
      parentId: paramParentId.value,
    };
  },
  headers: {
    Authorization: getToken(),
  },
  checkChunkUploadedByResponse: function (chunk, message) {
    let objMessage = {};
    try {
      objMessage = JSON.parse(message);
    } catch (e) {}
    if (objMessage.data) {
      return (
        (objMessage.data.uploadedChunks || []).indexOf(chunk.offset + 1) >= 0
      );
    }
    // fake response
    // objMessage.uploaded_chunks = [2, 3, 4, 5, 6, 8, 10, 11, 12, 13, 17, 20, 21]
    // check the chunk is uploaded
    return true;
  },
  maxChunkRetries: 0,
  chunkRetryInterval: null,
  progressCallbacksInterval: 500,
  successStatuses: [200, 201, 202],
  permanentErrors: [404, 415, 500, 501],
  initialPaused: false,
};

let uploader = undefined;
const assignFlag = ref(false);

//打开上传文件弹窗的回调
const rebindUploader = () => {
  if (uploader && !uploader.support) {
    ElMessage.error("本浏览器不支持simple-uploader，请更换浏览器重试");
  }
  if (uploader && !assignFlag.value) {
    //uploader.assignBrowse文件选择绑定要id元素上
    uploader.assignBrowse(document.getElementById("upload-content"));
    //uploader.assignDrop文件拖拽绑定到id元素上
    uploader.assignDrop(document.getElementById("upload-content"));
    assignFlag.value = true;
  }
};

//上传文件
const filesAdded = (files, fileList, event) => {
  // 插件在调用该方法之前会自动过滤选择的文件 去除正在上传的文件 新添加的文件就是第一个参数files
  uploadDialogVisible.value = false;
  try {
    files.forEach((f) => {
      f.pause();
      if (f.size > panUtil.getMaxFileSize()) {
        throw new Error(
          "文件：" +
            f.name +
            "大小超过了最大上传文件的限制（" +
            panUtil.translateFileSize(panUtil.getMaxFileSize()) +
            "）"
        );
      }
      let taskItem = {
        target: f,
        filename: f.name,
        fileSize: panUtil.translateFileSize(f.size),
        uploadedSize: panUtil.translateFileSize(0),
        status: panUtil.fileStatus.PARSING.code,
        statusText: panUtil.fileStatus.PARSING.text,
        timeRemaining: panUtil.translateTime(Number.POSITIVE_INFINITY),
        speed: panUtil.translateSpeed(f.averageSpeed),
        percentage: 0,
        parentId: new String(paramParentId.value),
      };
      // 添加
      taskStore.add(taskItem);
      MD5(f.file, (e, md5) => {
        f["uniqueIdentifier"] = md5;
        //数据库没有唯一标识
        //请求后端上传文件
        fileService.secUpload(
          {
            filename: f.name,
            identifier: md5,
            parentId: paramParentId.value,
          },
          (res) => {
            if (res.code === 0) {
              ElMessage.success("文件：" + f.name + " 上传完成");
              f.cancel();
              taskStore.remove(f.name);
              fileStore.loadFileList();
              if (uploader.files.length === 0) {
                taskStore.updateViewFlag(false);
              }
            } else {
              f.resume();
              taskStore.updateStatus({
                filename: f.name,
                status: panUtil.fileStatus.WAITING.code,
                statusText: panUtil.fileStatus.WAITING.text,
              });
            }
          },
          (res) => {
            f.resume();
            taskStore.updateStatus({
              filename: f.name,
              status: panUtil.fileStatus.WAITING.code,
              statusText: panUtil.fileStatus.WAITING.text,
            });
          }
        );
      });
    });
  } catch (e) {
    ElMessage.error(e.message);
    uploader.cancel();
    taskStore.clear();
    return false;
  }
  taskStore.updateViewFlag(true);
  return true;
};

//更新文件上传进度条
const uploadProgress = (rootFile, file, chunk) => {
  let uploadTaskItem = taskStore.getUploadTask(file.name);
  //文件是否正在上传
  if (file.isUploading()) {
    if (uploadTaskItem.status !== panUtil.fileStatus.UPLOADING.code) {
      taskStore.updateStatus({
        filename: file.name,
        status: panUtil.fileStatus.UPLOADING.code,
        statusText: panUtil.fileStatus.UPLOADING.text,
      });
    }
    taskStore.updateProcess({
      filename: file.name,
      speed: panUtil.translateSpeed(file.averageSpeed), //上传速度
      percentage: Math.floor(file.progress() * 100), //进度乘以100
      uploadedSize: panUtil.translateFileSize(file.sizeUploaded()), //把当前正在上传完的大小计算完后存储起来，直接正在上传大小/总大小
      timeRemaining: panUtil.translateTime(file.timeRemaining()), //上传时间
    });
  }
};

//文件合并
const doMerge = (file) => {
  let uploadTaskItem = taskStore.getUploadTask(file.name);
  //文件状态标识
  taskStore.updateStatus({
    filename: file.name,
    status: panUtil.fileStatus.MERGE.code,
    statusText: panUtil.fileStatus.MERGE.text,
  });
  //文件进度条
  taskStore.updateProcess({
    filename: file.name,
    speed: panUtil.translateSpeed(file.averageSpeed),
    percentage: 99,
    uploadedSize: panUtil.translateFileSize(file.sizeUploaded()),
    timeRemaining: panUtil.translateTime(file.timeRemaining()),
  });
  //文件合并
  fileService.merge(
    {
      filename: uploadTaskItem.filename,
      identifier: uploadTaskItem.target.uniqueIdentifier,
      parentId: uploadTaskItem.parentId,
      totalSize: uploadTaskItem.target.size,
    },
    (res) => {
      ElMessage.success("文件：" + file.name + " 上传完成");
      uploader.removeFile(file);
      fileStore.loadFileList();
      taskStore.updateStatus({
        filename: file.name,
        status: panUtil.fileStatus.SUCCESS.code,
        statusText: panUtil.fileStatus.SUCCESS.text,
      });
      taskStore.remove(file.name);
      if (uploader.files.length === 0) {
        taskStore.updateViewFlag(false);
      }
    },
    (res) => {
      file.pause();
      taskStore.updateStatus({
        filename: file.name,
        status: panUtil.fileStatus.FAIL.code,
        statusText: panUtil.fileStatus.FAIL.text,
      });
    }
  );
};

const fileUploaded = (rootFile, file, message, chunk) => {
  let res = {};
  try {
    res = JSON.parse(message);
  } catch (e) {}
  if (res.code === 0) {
    if (res.data) {
      if (res.data.mergeFlag) {
        //分片
        doMerge(file);
      } else if (
        res.data.uploadedChunks &&
        res.data.uploadedChunks.length === file.chunks.length
      ) {
        doMerge(file);
      }
    } else {
      ElMessage.success("文件：" + file.name + " 上传完成");
      uploader.removeFile(file);
      fileStore.loadFileList();
      //持续更新文件上传的状态
      taskStore.updateStatus({
        filename: file.name,
        status: panUtil.fileStatus.SUCCESS.code,
        statusText: panUtil.fileStatus.SUCCESS.text,
      });
      //上传文件任务列表移除
      taskStore.remove(file.name);
      if (uploader.files.length === 0) {
        taskStore.updateViewFlag(false);
      }
    }
  } else {
    file.pause();
    taskStore.updateStatus({
      filename: file.name,
      status: panUtil.fileStatus.FAIL.code,
      statusText: panUtil.fileStatus.FAIL.text,
    });
  }
};

const uploadComplete = () => {};

//上传出错
const uploadError = (rootFile, file, message, chunk) => {
  taskStore.updateStatus({
    filename: file.name,
    status: panUtil.fileStatus.FAIL.code,
    statusText: panUtil.fileStatus.FAIL.text,
  });
  taskStore.updateProcess({
    filename: file.name,
    speed: panUtil.translateSpeed(0),
    percentage: 0,
    uploadedSize: panUtil.translateFileSize(0),
    timeRemaining: panUtil.translateTime(Number.POSITIVE_INFINITY),
  });
};

const initUploader = () => {
  taskStore.clear();
  // 实例化一个上传对象
  uploader = new Uploader(fileOptions);
  // 如果不支持 需要降级的地方
  if (!uploader.support) {
    ElMessage.error("本浏览器不支持simple-uploader，请更换浏览器重试");
  }
  // 绑定进队列
  uploader.on("filesAdded", filesAdded);
  // 绑定进度
  uploader.on("fileProgress", uploadProgress);
  // 上传成功监听
  uploader.on("fileSuccess", fileUploaded);
  // 上传全部完成调用
  uploader.on("complete", uploadComplete);
  // 上传出错调用
  uploader.on("fileError", uploadError);
};

onMounted(() => {
  initUploader();
});
</script>

<style>
.upload-button-content {
  display: inline-block;
  margin-right: 10px;
}

.upload-content {
  width: 100%;
  height: 300px;
  line-height: 300px;
  display: flex;
  justify-content: center;
}

.upload-content .drag-content {
  border: 0.2em dashed #dcdfe6;
  border-radius: 1em;
  width: 80%;
  height: 250px;
  line-height: 250px;
  display: flex;
  align-items: center;
  flex-direction: column;
}

.upload-content .drag-content:hover {
  border: 0.2em dashed #409eff;
}

.upload-content .drag-content .drag-icon-content {
  height: 100px;
  line-height: 100px;
  width: 100px;
  margin-top: 25px;
}

.upload-content .drag-content .drag-text-content {
  display: block;
  height: 30px;
  line-height: 30px;
  margin-top: 30px;
}
</style>
