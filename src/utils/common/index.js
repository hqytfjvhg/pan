/**
 * Created by rubin on 2020/6/6.
 */

"use strict";

import { getToken } from "@/utils/cookie";
import txtIcon from "@/assets/imgs/txt.png";
import pdfIcon from "@/assets/imgs/pdf.png";
import pptIcon from "@/assets/imgs/ppt.png";
import excelIcon from "@/assets/imgs/excel.png";
import docIcon from "@/assets/imgs/doc.png";
import imgIcon from "@/assets/imgs/img.png";
import mp3Icon from "@/assets/imgs/mp3.png";
import mp4Icon from "@/assets/imgs/mp4.png";
import codeIcon from "@/assets/imgs/code.png";
import zipIcon from "@/assets/imgs/zip.png";
import folderIcon from "@/assets/imgs/folder1.png";

let panUtil = {
  COMMON_SEPARATOR: "__,__",
  fileStatus: {
    PARSING: {
      code: 1,
      text: "解析中",
    },
    WAITING: {
      code: 2,
      text: "等待上传",
    },
    UPLOADING: {
      code: 3,
      text: "正在上传",
    },
    PAUSE: {
      code: 4,
      text: "暂停上传",
    },
    SUCCESS: {
      code: 5,
      text: "上传成功",
    },
    FAIL: {
      code: 6,
      text: "上传失败",
    },
    MERGE: {
      code: 7,
      text: "服务器处理中",
    },
  },
  //文件大小计算
  translateFileSize(fileSize) {
    let KB_STR = "K",
      MB_STR = "M",
      GB_STR = "G",
      UNIT = 1024,
      fileSizeSuffix = KB_STR;
    fileSize = fileSize / UNIT;
    if (fileSize >= UNIT) {
      fileSize = fileSize / UNIT;
      fileSizeSuffix = MB_STR;
    }
    if (fileSize >= UNIT) {
      fileSize = fileSize / UNIT;
      fileSizeSuffix = GB_STR;
    }
    return fileSize.toFixed(2) + fileSizeSuffix;
  },
  //文件上传速度
  translateSpeed(byteSpeed) {
    return this.translateFileSize(byteSpeed) + "/s";
  },
  //上传时间
  translateTime(timeRemaining) {
    if (!timeRemaining || Number.POSITIVE_INFINITY === timeRemaining) {
      return "--:--:--";
    }
    let timeRemainingInt = parseInt(timeRemaining),
      hNum = Math.floor(timeRemainingInt / 3600),
      mNum = Math.floor((timeRemainingInt / 60) % 60),
      sNum = Math.floor(timeRemainingInt % 60),
      h = hNum < 10 ? "0" + hNum : hNum,
      m = mNum < 10 ? "0" + mNum : mNum,
      s = sNum < 10 ? "0" + sNum : sNum;
    return h + ":" + m + ":" + s;
  },
  checkUsername(username) {
    return !!username && /^[0-9A-Za-z]{6,16}$/.test(username);
  },
  checkPassword(password) {
    return !!password && password.length >= 8 && password.length <= 16;
  },
  //文件鼠标移入显示操作
  showOperation(dom) {
    let parentDiv = dom.firstElementChild;
    if (parentDiv && parentDiv.classList.contains("el-tooltip")) {
      let div = parentDiv.lastElementChild;
      // div.style.display = "inline-block";
      div.style.display = "flex";
      // div.style["align-items"] = "center";
    }
  },
  //鼠标移出不显示
  hiddenOperation(dom) {
    let parentDiv = dom.firstElementChild;
    if (parentDiv && parentDiv.classList.contains("el-tooltip")) {
      let div = parentDiv.lastElementChild;
      // div.style.display = "none";
    }
  },
  getFileFontElement(type) {
    let tagStr = folderIcon;
    switch (type) {
      case 0:
        // tagStr = "fa fa-folder-o";
        tagStr = folderIcon;
        break;
      case 2:
        // tagStr = "fa fa-file-archive-o";
        tagStr = zipIcon;
        break;
      case 3:
        // tagStr = "fa fa-file-excel-o";
        tagStr = excelIcon;
        // console.log(tagStr);
        break;
      case 4:
        // tagStr = "fa fa-file-word-o";
        tagStr = docIcon;
        break;
      case 5:
        // tagStr = "fa fa-file-pdf-o";
        // tagStr = "static/layui/images/pdf.png";
        tagStr = pdfIcon;
        break;
      case 6:
        // tagStr = "fa fa-file-text-o";
        tagStr = txtIcon;
        break;
      case 7:
        // tagStr = "fa fa-file-image-o";
        tagStr = imgIcon;
        break;
      case 8:
        // tagStr = "fa fa-file-audio-o";
        tagStr = mp3Icon;
        break;
      case 9:
        // tagStr = "fa fa-file-video-o";
        tagStr = mp4Icon;
        break;
      case 10:
        // tagStr = "fa fa-file-powerpoint-o";
        tagStr = pptIcon;
        break;
      case 11:
        // tagStr = "fa fa-file-code-o";
        tagStr = codeIcon;
        break;
      default:
        break;
    }
    return tagStr;
  },

  //预览图片
  getPreviewUrl(fileId) {
    //地址url+携带的文件id+
    return (
      this.getUrlPrefix() +
      "/file/preview?fileId=" +
      this.handleId(fileId) +
      "&authorization=" +
      getToken()
    );
  },
  getPreviewExcel(fileId) {
    return (
      this.getUrlPrefix() +
      "/file/office/preview?fileId=" +
      this.handleId(fileId) +
      "&authorization=" +
      getToken()
    );
  },
  getUrlPrefix() {
    // return "http://120.78.238.125:8082";
    // return "http://39.108.113.174:8082";
    return "http://192.168.1.170:8082";
    // return "http://192.168.154.83:8082";
  },
  //文件分片大小
  getChunkSize() {
    if (this.getChunkUploadSwitch()) {
      return 1024 * 1024 * 1;
    }
    return this.getMaxFileSize();
  },
  //超大文件大小
  getMaxFileSize() {
    return 1024 * 1024 * 1024 * 3;
  },
  getChunkUploadSwitch() {
    return true;
  },
  goHome() {
    window.location.href = "/";
  },
  //存储文件id
  handleId(id) {
    // console.log(encodeURIComponent(id));
    return encodeURIComponent(id);
  },
};

export default panUtil;
