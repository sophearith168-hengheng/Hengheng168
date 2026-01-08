<template>
  <nav class="navbar navbar-light bg-white shadow-sm px-4">
    <!-- Menu Icon -->
    <button class="btn btn-outline-secondary me-3" @click="toggleSidebar">
      <i class="bi bi-list fs-4"></i>
    </button>

    <div class="ms-auto">
      <img src="../../assets/images/1.jpg" class="rounded-circle" alt="User" />
    </div>
  </nav>
</template>

<script setup>
import { defineEmits } from "vue";

const emit = defineEmits(["toggle-sidebar"]);
function toggleSidebar() {
  emit("toggle-sidebar");
}
</script>

<style scoped>
img {
  width: 40px;
  height: 40px;
}
</style>
