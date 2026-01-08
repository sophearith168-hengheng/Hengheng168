<template>
  <aside class="sidebar bg-dark text-white" :class="{ closed: !open }">
    <div class="content p-3" v-show="open">
      <h5 class="text-center mb-4">Logo</h5>

      <ul class="nav nav-pills flex-column gap-1">
        <!-- Dashboard -->
        <li>
          <RouterLink to="/dashboard" class="nav-link" active-class="active">
            <i class="bi bi-speedometer me-2"></i>
            Dashboard
          </RouterLink>
        </li>

        <li class="nav-item">
          <a
            class="nav-link d-flex justify-content-between align-items-center"
            data-bs-toggle="collapse"
            href="#articleCollapse"
          >
            My Article
            <i class="bi bi-chevron-down"></i>
          </a>

          <div class="collapse" id="articleCollapse">
            <ul class="nav flex-column ms-3 mt-1">
              <li>
                <RouterLink
                  class="nav-link"
                  :to="{ name: 'ArticleView' }"
                  active-class="active"
                >
                  All Article
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  class="nav-link"
                  :to="{ name: 'CreateArticle' }"
                  active-class="active"
                >
                  Create Article
                </RouterLink>
              </li>
            </ul>
          </div>
        </li>

        <!-- Category -->
        <li>
          <RouterLink to="/category" class="nav-link" active-class="active">
            Category
          </RouterLink>
        </li>

        <!-- Logout -->
        <li class="nav-item mt-3">
          <button class="btn btn-danger w-100" @click="showLogoutModal = true">
            Logout
          </button>
        </li>
      </ul>
    </div>

    <!-- Logout Modal -->
    <modalLogout
      :modalShow="showLogoutModal"
      :loading="isLoggingOut"
      title="Confirm Logout"
      message="Are you sure you want to logout?"
      confirmText="Logout"
      @close="showLogoutModal = false"
      @confirm="handleLogout"
    />
  </aside>
</template>
<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import modalLogout from "../ui/modalLogout.vue";

defineProps({
  open: {
    type: Boolean,
    default: true,
  },
});

const showLogoutModal = ref(false);
const isLoggingOut = ref(false);

const authStore = useAuthStore();
const router = useRouter();

const handleLogout = async () => {
  isLoggingOut.value = true;

  try {
    await authStore.logout();
    router.push("/login");
  } finally {
    isLoggingOut.value = false;
    showLogoutModal.value = false;
  }
};
</script>

<style scoped>
.sidebar {
  width: 240px;
  height: 100vh;
  overflow: hidden;
  transition: width 0.3s ease;
  position: sticky; /* or position: fixed; */
  top: 0; /* keeps it at the top of the viewport */
}

.sidebar.closed {
  width: 0;
}

.nav-link {
  color: #adb5bd;
  border-radius: 6px;
}

.nav-link:hover,
.nav-link.active {
  background-color: #f1f3f5;
  color: #000;
}

.content {
  white-space: nowrap;
}
</style>
