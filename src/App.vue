<template>
  <el-button type="primary">测试按钮</el-button>
  <el-input v-model="value" placeholder="请输入内容"></el-input>
  <h1>svgtest</h1>
  <svg :style="{ color: 'red' }">
    <use xlink:href="#icon-camera"></use>
  </svg>
</template>

<script setup lang="ts">
import { ref } from "vue";

const value = ref("");
</script>
