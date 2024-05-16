<template>
  <div class="user-header">
    基本信息
    <el-card class="user-card">
      <el-tabs v-model="activeName">
        <el-tab-pane label="密码" name="password">
          <el-form
            label-width="100px"
            :rules="changePasswordRules"
            ref="changePasswordFormRef"
            :model="changePasswordForm"
            status-icon
            @submit.native.prevent
          >
            <el-form-item label="旧密码" prop="password">
              <el-input
                type="password"
                show-password
                ref="passwordEl"
                @keyup.enter.native="doChangePassword"
                v-model="changePasswordForm.password"
                autocomplete="off"
              />
            </el-form-item>
            <el-form-item label="新密码" prop="newPassword">
              <el-input
                type="password"
                show-password
                @keyup.enter.native="doChangePassword"
                v-model="changePasswordForm.newPassword"
                autocomplete="off"
              />
            </el-form-item>
            <el-form-item label="确认密码" prop="reNewPassword">
              <el-input
                type="password"
                show-password
                @keyup.enter.native="doChangePassword"
                v-model="changePasswordForm.reNewPassword"
                autocomplete="off"
              />
            </el-form-item>
            <el-form-item
              ><el-button
                color="#626aef"
                @click="doChangePassword"
                :loading="loading"
              >
                保存修改</el-button
              ></el-form-item
            >
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="密保" name="security">
          <el-form :model="securityForm" label-width="100px">
            <el-form-item label="密保问题" prop="question"
              ><el-input v-model="securityForm.question"></el-input>
            </el-form-item>
            <el-form-item label="密保答案" prop="answer"
              ><el-input v-model="securityForm.answer"></el-input
            ></el-form-item>
            <el-form-item
              ><el-button
                color="#626aef"
                @click="doChangeSecurity"
                :loading="loading"
              >
                保存修改</el-button
              ></el-form-item
            >
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="邮箱" name="email">
          <el-form :model="emailForm" label-width="100px"
            ><el-form-item label="绑定邮箱"
              ><el-input v-model="emailForm.email">
                <template #append>
                  <div @click="getEmailCode">{{ emailText }}</div>
                </template></el-input
              ></el-form-item
            >
            <el-form-item label="邮箱验证码"
              ><el-input v-model="emailForm.code"></el-input
            ></el-form-item>
            <el-form-item
              ><el-button
                color="#626aef"
                @click="doChangeEmail"
                :loading="loading"
              >
                保存修改</el-button
              ></el-form-item
            ></el-form
          >
        </el-tab-pane>
      </el-tabs></el-card
    >
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { ElMessage, ElNotification } from "element-plus";
import userService from "@/api/user";
import { useUserStore } from "@/stores/user";
import { storeToRefs } from "pinia";
import { getUserInfo, setUserInfo } from "@/utils/cookie";

const userStore = useUserStore();
const { userInfo } = storeToRefs(userStore);

const activeName = reactive("password");
const loading = ref(false);

//密保部分
const changePasswordFormRef = ref(null);

const changePasswordForm = reactive({
  password: "",
  newPassword: "",
  reNewPassword: "",
});
//检查密码
const checkReNewPassword = (rule, value, callback) => {
  if (value !== changePasswordForm.newPassword) {
    return callback(new Error("两次密码不一致"));
  } else {
    callback();
  }
};

//密码规则
const changePasswordRules = reactive({
  password: [
    { required: true, message: "请输入旧密码", trigger: "blur" },
    { min: 8, max: 16, message: "请输入8-16位的密码", trigger: "blur" },
  ],
  newPassword: [
    { required: true, message: "请输入新密码", trigger: "blur" },
    { min: 8, max: 16, message: "请输入8-16位的密码", trigger: "blur" },
  ],
  reNewPassword: [
    { required: true, message: "请输入确认密码", trigger: "blur" },
    { validator: checkReNewPassword, trigger: "blur" },
  ],
});

//修改密码
const doChangePassword = async () => {
  await changePasswordFormRef.value.validate((valid, fields) => {
    if (valid) {
      loading.value = true;
      userService.changePassword(
        {
          oldPassword: changePasswordForm.password,
          newPassword: changePasswordForm.newPassword,
        },
        () => {
          loading.value = false;
          //   changePasswordDialogVisible.value = false;
          ElNotification({
            title: "成功",
            message: "密码修改成功,即将跳转至登录页面",
            type: "success",
          });
          setTimeout(goLogin, 1000);
        },
        (res) => {
          ElMessage.error(res.message);
          loading.value = false;
        }
      );
    }
  });
};

//密保部分
const validateForm = (formData) => {
  for (const key in formData) {
    if (formData.hasOwnProperty(key) && !formData[key]) {
      ElMessage.error("数据不能为空");
      return false; // 发现空值，立即返回false表示验证未通过
    }
  }
  return true;
};

// console.log(getUserInfo());
const cookieUserInfo = getUserInfo();
const securityForm = reactive({
  question: cookieUserInfo?.question || "",
  answer: "",
});

const doChangeSecurity = () => {
  if (!validateForm(securityForm)) {
    return; // 如果验证未通过，直接返回不执行后续操作
  }
  loading.value = true;
  userService.changeSecurity(
    securityForm,
    () => {
      loading.value = false;
      cookieUserInfo.question = securityForm.question;
      setUserInfo(cookieUserInfo);
      ElMessage.success("保存成功");
      // securityForm.question = "";
      // securityForm.answer = "";
    },
    (res) => {
      ElMessage.error(res.message);
      loading.value = false;
    }
  );
};

//邮箱部分
const emailForm = reactive({
  email: cookieUserInfo?.email || "",
  code: "",
});
const emailText = ref("获取邮箱验证码");
const time = ref(59);
//获取邮箱验证码
const getEmailCode = () => {
  if (
    !validateForm({ email: emailForm.email }) ||
    emailText.value != "获取邮箱验证码"
  ) {
    return; // 如果验证未通过，直接返回不执行后续操作
  }
  userService.getEmailCode(
    { email: emailForm.email },
    () => {
      ElMessage.success("发送成功");
      let timer = setInterval(function () {
        if (time.value > 1) {
          time.value--;
          emailText.value = `${time.value}s 后重新获取`;
        } else {
          clearInterval(timer);
          emailText.value = "获取邮箱验证码";
          time.value = 59;
        }
      }, 1000);
      // emailText.value = "发送成功";
    },
    (res) => {
      ElMessage.error(res.message);
    }
  );
};
//修改邮箱
const doChangeEmail = () => {
  if (!validateForm(emailForm)) {
    return; // 如果验证未通过，直接返回不执行后续操作
  }
  loading.value = true;
  userService.changeEmail(
    emailForm,
    () => {
      loading.value = false;
      // (emailForm.email = ""), (emailForm.code = "");
      cookieUserInfo.email = cookieUserInfo.email;
      setUserInfo(cookieUserInfo);
      ElMessage.success("保存成功");
    },
    (res) => {
      ElMessage.error(res.message);
      loading.value = false;
    }
  );
};
</script>

<style scoped>
.user-header {
  margin: 20px 0 0 30px;
}
.user-card {
  max-width: 600px;
  height: 500px;
  margin-top: 20px;
}
:deep(.el-form) {
  display: block;
}
</style>
