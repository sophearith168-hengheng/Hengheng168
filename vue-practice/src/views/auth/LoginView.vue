<template>
  <div
    class="container-fluid vh-100 d-flex justify-content-center align-items-center bg-light"
  >
    <div class="card shadow-lg" style="width: 380px">
      <div class="card-body p-4">
        <h3 class="text-center mb-4 fw-bold">Login</h3>

        <div class="mb-3" v-if="authStore.errorMessage">
          <small class="text-danger d-block text-center fw-medium">
            {{ authStore.errorMessage }}
          </small>
        </div>

        <!-- Email -->
        <!-- <div class="mb-3">
          <label class="form-label fw-semibold">Email address</label>
          <input
            type="email"
            class="form-control"
            :class="{ 'is-invalid': errors.email }"
            placeholder="example@email.com"
            v-model="email"
            @keydown.enter="focusPassword"
          />
          <div v-if="errors.email" class="invalid-feedback">
            {{ errors.email }}
          </div>
        </div> -->
        <BaseInput
          label="Email"
          type="email"
          placeholder="example@email.com"
          v-model="email"
          :error="errors.email"
        />

        <!-- Password -->
        <BaseInput
          label="Password"
          type="password"
          v-model="password"
          :error="errors.password"
          placeholder="••••••••"
        />

        <!-- Login Button with Loading State -->
        <BaseButton
          :loading="loading"
          :disabled="loading"
          default-text="Login"
          loading-text="Logging in..."
          @click="handleLogin"
          class="w-100"
        >
          Login
        </BaseButton>
        <!-- <buttonbase class="btn btn-primary w-100" @click="handleLogin">
          Login
        </buttonbase> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { z } from "zod";
import BaseButton from "@/components/ui/ButtunLoading.vue";
import buttonbase from "@/components/ui/BaseButton.vue";
import BaseInput from "@/components/ui/BaseInput.vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

// Reactive state
const email = ref("");
const password = ref("");
const errors = ref({ email: "", password: "" });
const loading = ref(false); // This controls the spinner

const router = useRouter();
const authStore = useAuthStore();

// Focus management
const passwordInput = ref(null);
const focusPassword = () => passwordInput.value?.focus();

// Zod validation schema (with Khmer messages)
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "បញ្ចូលអ៊ីមែលមកប្រូ")
    .email("អ៊ីមែលប្រូឯងគេបញ្ចូលចឹងមែន"),
  password: z.string().min(6, "ពាក្យសម្ងាត់បញ្ចូលអោយឡូយតិចមកប្រូ"),
});

async function handleLogin() {
  // Prevent double submission
  if (loading.value) return;

  // Clear previous errors
  authStore.errorMessage = "";
  errors.value = { email: "", password: "" };

  // Client-side validation
  const result = loginSchema.safeParse({
    email: email.value.trim(),
    password: password.value,
  });

  if (!result.success) {
    const formatted = result.error.format();
    errors.value = {
      email: formatted.email?._errors[0] || "",
      password: formatted.password?._errors[0] || "",
    };
    return;
  }

  // Start loading
  loading.value = true;

  try {
    // Call your auth store login action (assumes it throws on failure)
    await authStore.login(email.value.trim(), password.value);

    // Success → redirect
    router.push({ name: "DashboardView" });
  } catch (error) {
    // Error is already handled in the store (authStore.errorMessage)
    // If not, you can set it here:
    // authStore.errorMessage = "Invalid email or password";
    console.error("Login failed:", error);
  } finally {
    // Always stop loading
    loading.value = false;
  }
}
</script>

<style scoped>
.invalid-feedback {
  display: block;
  margin-top: 0.25rem;
}

.text-danger {
  font-size: 0.875rem;
}
</style>
