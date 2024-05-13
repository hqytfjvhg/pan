<template>
  <!-- <div class="login-content"> -->
  <!-- <div class="content">
      <div class="form sign-in">
        <h2>R Pan 登录</h2>
        <label>
          <span>用户名</span>
          <input
            type="text"
            @keyup.enter="doLogin"
            v-model="loginForm.username"
            ref="usernameEl"
          />
        </label>
        <label>
          <span>密码</span>
          <input
            type="password"
            @keyup.enter="doLogin"
            v-model="loginForm.password"
          />
        </label>
        <p class="forgot-pass">
          <a href="javascript:" @click="goForget"> 忘记密码？ </a>
        </p>
        <el-button
          type="warning"
          class="submit"
          :loading="loading"
          @click="doLogin"
          round
          >登 录</el-button
        >
      </div>
      <div class="sub-cont">
        <div class="img">
          <div class="img__text m--up">
            <h2>还未注册？</h2>
            <p>立即注册，享受独有空间！</p>
          </div>
          <div class="img__btn" @click="goRegister">
            <span class="m--up">去 注 册</span>
          </div>
        </div>
      </div>
    </div> -->
  <!-- </div> -->
  <div class="container">
    <div class="forms-container">
      <div class="signin-signup">
        <form action="#" class="sign-in-form">
          <h2 class="title">登录</h2>
          <div class="input-field">
            <i class="fa fa-user"></i>
            <input
              type="text"
              placeholder="用户名"
              @keyup.enter="doLogin"
              v-model="loginForm.username"
              ref="usernameEl"
              v-if="login"
            />
            <input
              type="text"
              placeholder="邮箱"
              @keyup.enter="doLogin"
              v-model="emailForm.email"
              ref="emailEl"
              v-if="!login"
            />
            <input
              type="button"
              :value="emailText"
              v-if="!login"
              class="email-code"
              @click="getEmailCode"
            />
          </div>
          <div class="input-field">
            <i class="fa fa-lock"></i>
            <input
              type="password"
              placeholder="密码"
              @keyup.enter="doLogin"
              v-model="loginForm.password"
              v-if="login"
            />
            <input
              type="text"
              placeholder="验证码"
              @keyup.enter="doLogin"
              v-model="emailForm.code"
              v-if="!login"
            />
          </div>

          <p class="forgot-pass">
            <a href="javascript:" @click="goForget"> 忘记密码？ </a>
          </p>

          <el-button
            type="primary"
            class="btn solid"
            :loading="loading"
            @click="doLogin"
            >立即登录</el-button
          >
          <p class="social-text">通过其他方式</p>
          <div class="social-media">
            <el-tooltip content="QQ邮箱登录" placement="bottom" effect="drak">
              <a href="#" class="social-icon" @click="goEmail">
                <i class="fa fa-qq"></i> </a
            ></el-tooltip>
            <a href="#" class="social-icon">
              <i class="fa fa-weixin"></i>
            </a>
            <a href="#" class="social-icon">
              <i class="fa fa-weibo"></i>
            </a>
            <a href="#" class="social-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="16"
                width="14"
                viewBox="0 0 448 512"
              >
                <path
                  d="M377.7 32H70.3C31.4 32 0 63.4 0 102.3v307.5C0 448.6 31.4 480 70.3 480h307.5c38.5 0 69.8-31.1 70.3-69.6-46-25.6-110.6-60.3-171.6-88.4-32.1 44-84.1 81-148.6 81-70.6 0-93.7-45.3-97-76.4-4-39 14.9-81.5 99.5-81.5 35.4 0 79.4 10.3 127.1 25 16.5-30.1 26.5-60.3 26.5-60.3h-178.2v-16.7h92.1v-31.2H88.3v-19h109.4V92.3h50.9v50.4h109.4v19H248.6v31.2h88.8s-15.2 46.6-38.4 90.9c48.9 16.7 100 36 148.6 52.7V102.3C447.8 63.6 416.4 32 377.7 32zM47.3 323c1 20.2 10.3 53.7 69.9 53.7 52.1 0 92.6-39.7 117.9-72.9-44.6-18.7-84.5-31.4-109.4-31.4-67.5 0-79.4 33.1-78.4 50.6z"
                />
              </svg>
            </a>
          </div>
        </form>

        <form action="#" class="sign-up-form">
          <h2 class="title">注册</h2>
          <div class="input-field">
            <i class="fa fa-user"></i>
            <input
              type="text"
              placeholder="用户名"
              v-model="registerForm.username"
              @keyup.enter="doRegister"
              ref="usernameEl"
            />
          </div>
          <div class="input-field">
            <i class="fa fa-lock"></i>
            <input
              type="password"
              placeholder="密码"
              v-model="registerForm.password"
              @keyup.enter="doRegister"
            />
          </div>
          <div class="input-field">
            <i class="fa fa-lock"></i>
            <input
              type="password"
              placeholder="确认密码"
              v-model="registerForm.rePassword"
              @keyup.enter="doRegister"
            />
          </div>
          <div class="input-field">
            <i class="fa fa-lock"></i>
            <input
              placeholder="密保问题"
              v-model="registerForm.question"
              @keyup.enter="doRegister"
            />
          </div>
          <div class="input-field">
            <i class="fa fa-lock"></i>
            <input
              placeholder="密保答案"
              v-model="registerForm.answer"
              @keyup.enter="doRegister"
            />
          </div>

          <!-- <input type="submit" class="btn" value="立即注册" /> -->
          <el-button class="btn" :loading="loading" @click="doRegister"
            >立即注册</el-button
          >

          <p class="social-text">通过其他方式</p>
          <div class="social-media">
            <a href="#" class="social-icon"> <i class="fa fa-qq"></i> </a>
            <a href="#" class="social-icon">
              <i class="fa fa-weixin"></i>
            </a>
            <a href="#" class="social-icon">
              <i class="fa fa-weibo"></i>
            </a>
            <a href="#" class="social-icon">
              <!-- <i class="fa fa-alipay"></i> -->
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="16"
                width="14"
                viewBox="0 0 448 512"
              >
                <path
                  d="M377.7 32H70.3C31.4 32 0 63.4 0 102.3v307.5C0 448.6 31.4 480 70.3 480h307.5c38.5 0 69.8-31.1 70.3-69.6-46-25.6-110.6-60.3-171.6-88.4-32.1 44-84.1 81-148.6 81-70.6 0-93.7-45.3-97-76.4-4-39 14.9-81.5 99.5-81.5 35.4 0 79.4 10.3 127.1 25 16.5-30.1 26.5-60.3 26.5-60.3h-178.2v-16.7h92.1v-31.2H88.3v-19h109.4V92.3h50.9v50.4h109.4v19H248.6v31.2h88.8s-15.2 46.6-38.4 90.9c48.9 16.7 100 36 148.6 52.7V102.3C447.8 63.6 416.4 32 377.7 32zM47.3 323c1 20.2 10.3 53.7 69.9 53.7 52.1 0 92.6-39.7 117.9-72.9-44.6-18.7-84.5-31.4-109.4-31.4-67.5 0-79.4 33.1-78.4 50.6z"
                />
              </svg>
            </a>
          </div>
        </form>
      </div>
    </div>

    <div class="panels-container">
      <div class="panel left-panel">
        <div class="content">
          <h3>加入我们</h3>
          <p>加入我们，成为本站的一份子。</p>
          <button class="btn transparent" id="sign-up-btn">去注册</button>
        </div>
        <img src="@/assets/imgs/log.svg" class="image" alt="" />
      </div>
      <div class="panel right-panel">
        <div class="content">
          <h3>已有帐号？</h3>
          <p>立即登录已有帐号，享受独家权益。</p>
          <button class="btn transparent" id="sign-in-btn">去登录</button>
        </div>
        <img src="@/assets/imgs/register.svg" class="image" alt="" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import panUtil from "@/utils/common";
import { ElMessage } from "element-plus";
import userService from "@/api/user";
import { setToken, setUserInfo } from "@/utils/cookie";
import { useFileStore } from "@/stores/file";
import { useUserStore } from "@/stores/user";
import "@/assets/css/loginRegister.css";

const router = useRouter();
//向store存储信息
const fileStore = useFileStore();
const userStore = useUserStore();

//fileStore先导出方法，直接commit
const { setParentId, setDefaultParentId, setDefaultParentFilename } = fileStore;
const { setUsername } = userStore;

const loading = ref(false);

const login = ref(true);

const loginForm = reactive({
  username: "",
  password: "",
});

const emailForm = reactive({
  email: "",
  code: "",
});
const goEmail = () => {
  login.value = false;
};
//判空函数
const validateForm = (formData) => {
  for (const key in formData) {
    if (formData.hasOwnProperty(key) && !formData[key]) {
      ElMessage.error("邮箱不能为空");
      return false; // 发现空值，立即返回false表示验证未通过
    }
  }
  return true;
};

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
  userService.useEmailLogin(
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

const usernameEl = ref(null);
onMounted(() => {
  usernameEl.value.focus();

  const sign_in_btn = document.querySelector("#sign-in-btn");
  const sign_up_btn = document.querySelector("#sign-up-btn");
  const container = document.querySelector(".container");

  sign_up_btn.addEventListener("click", () => {
    container.classList.add("sign-up-mode");
  });

  sign_in_btn.addEventListener("click", () => {
    container.classList.remove("sign-up-mode");
  });
});

const doLogin = () => {
  // console.log(loginForm);
  loading.value = true;
  let data = null;
  if (login.value) {
    if (checkLoginForm()) {
      //请求
      userService.login(
        //传参
        loginForm,
        //返回结果
        (res) => {
          saveUserData(res);
          // console.log(11111);
          // //在cookie存token
          // setToken(res.data.token);
          // // setToken(res.data);
          // userService.info(
          //   (res) => {
          //     setParentId(res.data.rootFileId);
          //     setDefaultParentId(res.data.rootFileId);
          //     setDefaultParentFilename(res.data.rootFilename);
          //     setUsername(res.data.username);
          //     router.push({ name: "Index" });
          //   },
          //   (res) => {
          //     ElMessage.error(res.message);
          //     console.log(res.message);
          //   }
          // );
        },
        (res) => {
          ElMessage.error(res.message);
          loading.value = false;
        }
      );
    }
  } else {
    userService.loginByEmail(
      emailForm,
      (res) => {
        saveUserData(res);
      },
      (res) => {
        ElMessage.error(res.message);
        loading.value = false;
      }
    );
  }
};

const saveUserData = (res) => {
  //在cookie存token
  setToken(res.data.token);
  setUserInfo(res.data);
  // setUserInfo(res.data);
  // setToken(res.data);
  userService.info(
    (res) => {
      setParentId(res.data.rootFileId);
      setDefaultParentId(res.data.rootFileId);
      setDefaultParentFilename(res.data.rootFilename);
      setUsername(res.data.username);
      router.push({ name: "Index" });
    },
    (res) => {
      ElMessage.error(res.message);
      console.log(res.message);
    }
  );
};

const goForget = () => {
  router.push({ name: "Forget" });
};

const checkLoginForm = () => {
  if (!panUtil.checkUsername(loginForm.username)) {
    ElMessage.error("请输入6-16位只包含数字和字母的用户名");
    return false;
  }
  if (!panUtil.checkPassword(loginForm.password)) {
    ElMessage.error("请输入8-16位的密码");
    return false;
  }
  return true;
};

// const goRegister = () => {
//   router.push({ name: "Register" });
// };

//注册
const registerForm = reactive({
  username: "",
  password: "",
  rePassword: "",
  question: "",
  answer: "",
});

const doRegister = () => {
  if (checkRegisterForm()) {
    loading.value = true;
    userService.register(
      registerForm,
      () => {
        ElMessage.success("注册成功！即将跳转至登录页面");
        // setTimeout(goLogin, 1000)
        //模拟点击事件跳转到登录模块
        const sign_in_btn = document.querySelector("#sign-in-btn");
        const clickEvent = new Event("click");
        sign_in_btn.dispatchEvent(clickEvent);
        loading.value = false;
      },
      (res) => {
        ElMessage.error(res.message);
        loading.value = false;
      }
    );
  }
};

const checkRegisterForm = () => {
  if (!panUtil.checkUsername(registerForm.username)) {
    ElMessage.error("请输入6-16位只包含数字和字母的用户名");
    return false;
  }
  if (!panUtil.checkPassword(registerForm.password)) {
    ElMessage.error("请输入8-16位的密码");
    return false;
  }
  if (
    !registerForm.rePassword ||
    registerForm.password !== registerForm.rePassword
  ) {
    ElMessage.error("两次密码输入不一致");
    return false;
  }
  if (!registerForm.question) {
    ElMessage.error("请输入密保问题");
    return false;
  }
  if (!registerForm.answer) {
    ElMessage.error("请输入密保答案");
    return false;
  }
  return true;
};
</script>

<style scoped>
.email-code {
  background-color: #d2d2d2;
  border-radius: 10px;
  height: 35px;
}
/* *,
*:before,
*:after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
} */

/* input {
  border: none;
  outline: none;
  background: none;
  font-family: "Open Sans", Helvetica, Arial, sans-serif;
} */

/* .content {
  overflow: hidden;
  position: absolute;
  left: 50%;
  top: 50%;
  width: 900px;
  height: 550px;
  margin: -300px 0 0 -450px;
  background: #fff;
} */

/* .form {
  position: relative;
  width: 640px;
  height: 100%;
  padding: 50px 30px 0;
} */

/* .sub-cont {
  overflow: hidden;
  position: absolute;
  left: 640px;
  top: 0;
  width: 900px;
  height: 100%;
  padding-left: 260px;
  background: #fff;
}

button {
  display: block;
  margin: 0 auto;
  width: 260px;
  height: 36px;
  border-radius: 30px;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
} */
/* 
.img {
  overflow: hidden;
  z-index: 2;
  position: absolute;
  left: 0;
  top: 0;
  width: 260px;
  height: 100%;
  padding-top: 360px;
} */

/* .img:before {
  content: "";
  position: absolute;
  right: 0;
  top: 0;
  width: 900px;
  height: 100%;
  background-image: url(@/assets/imgs/bg.jpg);
  background-size: cover;
}

.img:after {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
} */

/* .img__text {
  z-index: 2;
  position: absolute;
  left: 0;
  top: 50px;
  width: 100%;
  padding: 0 20px;
  text-align: center;
  color: #fff;
}

.img__text h2 {
  margin-bottom: 10px;
  font-weight: normal;
}

.img__text p {
  font-size: 14px;
  line-height: 1.5;
} */

/* .img__btn {
  overflow: hidden;
  z-index: 2;
  position: relative;
  width: 100px;
  height: 36px;
  margin: 0 auto;
  background: transparent;
  color: #fff;
  text-transform: uppercase;
  font-size: 15px;
  cursor: pointer;
}

.img__btn:after {
  content: "";
  z-index: 2;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  border: 2px solid #fff;
  border-radius: 30px;
}

.img__btn span {
  position: absolute;
  left: 0;
  top: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
} */

/* h2 {
  width: 100%;
  font-size: 26px;
  text-align: center;
  font-weight: normal;
}

label {
  display: block;
  width: 260px;
  margin: 25px auto 0;
  text-align: center;
}

label span {
  font-size: 12px;
  color: #909399;
  text-transform: uppercase;
} */

/* input {
  display: block;
  width: 100%;
  margin-top: 5px;
  padding-bottom: 5px;
  font-size: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.4);
  text-align: center;
} */

/* .submit {
  margin-top: 40px !important;
}

.forgot-pass {
  margin-top: 15px;
  text-align: center;
  font-size: 12px;
  color: #cfcfcf;
}

.forgot-pass a {
  color: #cfcfcf;
} */
</style>
