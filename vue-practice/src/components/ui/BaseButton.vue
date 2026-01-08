<!-- <template>
  <div>
    <button class="btn btn-primary w-100 fw-semibold"></button>
  </div>
</template>
<script setup>
defineProps({
  type: {
    type: String,
    default: "submit",
  },
  backgroundColor: {
    type: String,
    default: "bg-primary",
  },
});
</script>
<style scoped></style> -->

<template>
  <button :type="type" class="btn w-50 fw-semibold" :class="backgroundColor">
    <slot />
  </button>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: "submit",
  },
  backgroundColor: {
    type: String,
    default: "btn-primary",
  },
});
</script>
