<template>
  <button class="base-btn" :disabled="disabled || loading" @click="handleClick">
    <!-- Loading state: only spinner + loading text, perfectly centered -->
    <template v-if="loading">
      <div class="spinner-border text-light" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <span class="ms-2">{{ loadingText }}</span>
    </template>

    <!-- Default state: just the normal text -->
    <span v-else>{{ defaultText }}</span>
  </button>
</template>

<script setup>
const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  defaultText: {
    type: String,
    default: "Login",
  },
  loadingText: {
    type: String,
    default: "Loading...",
  },
});

const emit = defineEmits(["click"]);

const handleClick = (event) => {
  if (!props.loading && !props.disabled) {
    emit("click", event);
  }
};
</script>

<style scoped>
.base-btn {
  width: 70%;
  padding: 14px;
  border-radius: 12px;
  border: none;
  background-color: #1450f7;
  color: white;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;

  display: flex;
  justify-content: center;
  align-items: center;

  min-height: 56px;
  gap: 10px;
}

.base-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Make spinner white/light to be visible on blue background */
.spinner-border {
  width: 1.4rem;
  height: 1.4rem;
  color: white; /* fallback */
}
</style>
