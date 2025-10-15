// src/main.ts
import { createApp } from "vue";
import App from "./App.vue";

// Element Plus
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
// 中文语言包
import zhCn from "element-plus/dist/locale/zh-cn.js";

// SVG 图标注册
import "virtual:svg-icons-register";

const app = createApp(App);
app.use(ElementPlus, { locale: zhCn });
app.mount("#app");

// 测试函数
const fun = () => {
  console.log("我爱你足够");
};
fun();
