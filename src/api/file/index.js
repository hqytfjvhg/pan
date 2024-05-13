/**
 * Created by rubin on 2020/6/26.
 */

"use strict";

import http from "@/utils/http";

let fileService = {
  list: function (params, resolve, reject) {
    http({
      url: "/files",
      params: params,
      method: "get",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  createFolder: function (data, resolve, reject) {
    http({
      url: "/file/folder",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  update: function (data, resolve, reject) {
    http({
      url: "/file",
      data: data,
      method: "put",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  delete: function (data, resolve, reject) {
    http({
      url: "/file",
      data: data,
      method: "delete",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  getFolderTree: function (resolve, reject) {
    http({
      url: "/file/folder/tree",
      params: {},
      method: "get",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  transfer: function (data, resolve, reject) {
    http({
      url: "/file/transfer",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  copy: function (data, resolve, reject) {
    http({
      url: "/file/copy",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  search: function (params, resolve, reject) {
    http({
      url: "/file/search",
      params: params,
      method: "get",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  getBreadcrumbs: function (params, resolve, reject) {
    http({
      url: "/file/breadcrumbs",
      params: params,
      method: "get",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  //上传文件
  secUpload: function (data, resolve, reject) {
    http({
      url: "/file/sec-upload",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  //文件合并
  merge: function (data, resolve, reject) {
    http({
      url: "/file/merge",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  //第一次识别文件
  firstIdentify: function (params, resolve, reject) {
    http({
      url: "/file/voiceRecognize",
      //  +
      // data.encFileId +
      // "&realFileId=" +
      // data.realFileId +
      // "&forcedRefresh=" +
      // data.forcedRefresh,
      params: params,
      method: "get",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  //下载到邮箱
  downVoiceToEamil: function (data, resolve, reject) {
    http({
      url:
        "/file/downloadRecognizeToEmail?encFileId=" +
        data.encFileId +
        "&realFileId=" +
        data.realFileId,
      method: "get",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
  //识别结果下载到浏览器
  downVoice: function (params, resolve, reject) {
    http({
      url: "/file/downRecognizeToBrowser",
      params: params,
      method: "get",
    })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  },
};

export default fileService;
