/**
 * Created by rubin on 2020/6/6.
 */

"use strict";

import http from "@/utils/http";
import simpleHttp from "@/utils/simple-http";

let userService = {
  login: function (data, resolve, reject) {
    http({
      url: "/user/login",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  loginByEmail: function (data, resolve, reject) {
    http({
      url: "/user/loginByEmail",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  register: function (data, resolve, reject) {
    http({
      url: "/user/register",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  info: function (resolve, reject) {
    http({
      url: "/user/",
      params: {},
      method: "get",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  checkUsername: function (data, resolve, reject) {
    http({
      url: "/user/username/check",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  checkAnswer: function (data, resolve, reject) {
    http({
      url: "/user/answer/check",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  resetPassword: function (data, resolve, reject) {
    http({
      url: "/user/password/reset",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  changePassword: function (data, resolve, reject) {
    http({
      url: "/user/password/change",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  exit: function (resolve, reject) {
    http({
      url: "/user/exit",
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  searchHistories: function (resolve, reject) {
    http({
      url: "/user/search/histories",
      params: {},
      method: "get",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  checkUserLoginStatus: function (params, resolve, reject) {
    http({
      url: "/user/login/status",
      params: params,
      method: "get",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  infoWithoutPageJump(resolve) {
    simpleHttp({
      url: "/user/",
      params: {},
      method: "get",
    }).then((res) => resolve(res));
  },
  changeSecurity: function (data, resolve, reject) {
    http({
      url: "/user/resetQuestionAndAnswer",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  changeEmail: function (data, resolve, reject) {
    http({
      url: "/user/bindEmailToUser",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  getEmailCode: function (data, resolve, reject) {
    http({
      url: "/user/getBindEmailVerificationCode",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
  useEmailLogin: function (data, resolve, reject) {
    http({
      url: "/user/getLoginVerificationCodeByBindEmail",
      data: data,
      method: "post",
    })
      .then((res) => resolve(res))
      .catch((res) => reject(res));
  },
};

export default userService;
