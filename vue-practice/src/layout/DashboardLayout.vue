<template>
  <div class="d-flex">
    <!-- Sidebar -->
    <Sidebar :open="isSidebarOpen" />

    <!-- Main area -->
    <div class="flex-grow-1 min-vh-100 bg-light">
      <!-- Navbar -->
      <Navbar @toggle-sidebar="toggleSidebar" />

      <!-- Page content -->
      <main class="p-4">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Navbar from "@/components/dashboardComponent/Navbar.vue";
import Sidebar from "@/components/dashboardComponent/Sidebar.vue";

const isSidebarOpen = ref(true);

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value;
}
</script>
