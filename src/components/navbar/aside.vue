<template>
  <div>
    <div class="menuToggle"></div>
    <div class="sidebar">
      <ul>
        <li class="logo" style="--bg: #333">
          <a href="#">
            <div class="icon"><ion-icon name="logo-apple"></ion-icon></div>
            <div class="text">Website Logo</div>
          </a>
        </li>
        <div class="menu-list">
          <li style="--bg: #f44336" class="active">
            <a href="#">
              <div class="icon"><ion-icon name="home-outline"></ion-icon></div>
              <div class="text">Home</div>
            </a>
          </li>

          <li style="--bg: #ffa117">
            <a href="#">
              <div class="icon">
                <ion-icon name="person-outline"></ion-icon>
              </div>
              <div class="text">Profile</div>
            </a>
          </li>

          <li style="--bg: #0fc70f">
            <a href="#">
              <div class="icon">
                <ion-icon name="chatbubble-outline"></ion-icon>
              </div>
              <div class="text">Inbox</div>
            </a>
          </li>

          <li style="--bg: #2196f3">
            <a href="#">
              <div class="icon">
                <ion-icon name="bar-chart-outline"></ion-icon>
              </div>
              <div class="text">Analytics</div>
            </a>
          </li>

          <li style="--bg: #b145e9">
            <a href="#">
              <div class="icon"><ion-icon name="cart-outline"></ion-icon></div>
              <div class="text">Order</div>
            </a>
          </li>

          <li style="--bg: #e91163">
            <a href="#">
              <div class="icon">
                <ion-icon name="settings-outline"></ion-icon>
              </div>
              <div class="text">Settings</div>
            </a>
          </li>
        </div>
        <div class="bottom">
          <li style="--bg: #333">
            <a href="#">
              <div class="icon">
                <div class="imgBx">
                  <img src="" alt="user" />
                </div>
              </div>
              <div class="text">Muhammad Irshad</div>
            </a>
          </li>

          <li style="--bg: #333">
            <a href="#">
              <div class="icon">
                <ion-icon name="log-out-outline"></ion-icon>
              </div>
              <div class="text">Logout</div>
            </a>
          </li>
        </div>
      </ul>
    </div>
  </div>
</template>

<!-- <script
  type="module"
  src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"
></script>
<script
  nomodule
  src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"
></script> -->

<script>
import { onMounted, ref } from "vue";
import "@/assets/css/aside.css";

// 引入 IonIcons 组件
// onMounted(() => {
//   // IonIcons 的按需加载
//   const ionIconsScript = document.createElement("script");
//   ionIconsScript.setAttribute("type", "module");
//   ionIconsScript.setAttribute(
//     "src",
//     "https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"
//   );

//   document.head.appendChild(ionIconsScript);

//   const ionIconsFallbackScript = document.createElement("script");
//   ionIconsFallbackScript.setAttribute("type", "nomodule");
//   ionIconsFallbackScript.setAttribute(
//     "src",
//     "https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"
//   );
//   document.head.appendChild(ionIconsFallbackScript);
// });

// const menuToggle = document.querySelector(".menuToggle"),
//   sidebar = document.querySelector(".sidebar"),
// Menulist = document.querySelectorAll(".menu-list li");

// menuToggle.onclick = function () {
//   menuToggle.classList.toggle("active");
//   sidebar.classList.toggle("active");
// };

// function activeLink() {
//   Menulist.forEach((item) => item.classList.remove("active"));
//   this.classList.add("active");
// }

// Menulist.forEach((item) => item.addEventListener("click", activeLink));

const menuToggle = ref(null);
const sidebar = ref(null);
const Menulist = ref([]);

onMounted(() => {
  menuToggle.value = document.querySelector(".menuToggle");
  sidebar.value = document.querySelector(".sidebar");
  Menulist.value = Array.from(document.querySelectorAll(".menu-list li"));

  menuToggle.value.onclick = function () {
    menuToggle.value.classList.toggle("active");
    sidebar.value.classList.toggle("active");
  };

  function activeLink() {
    Menulist.value.forEach((item) => item.classList.remove("active"));
    this.classList.add("active");
  }

  Menulist.value.forEach((item) => item.addEventListener("click", activeLink));
});
</script>

<style lang="scss" scoped></style>
