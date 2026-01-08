<!-- BaseCard.vue -->
<template>
  <div class="card h-100 shadow-sm border-0">
    <div class="card-body d-flex flex-column">
      <h5 v-if="title" class="card-title">{{ title }}</h5>

      <div class="card-text flex-grow-1">
        <slot />
      </div>

      <div
        v-if="$slots.footer"
        class="card-footer text-muted small bg-transparent"
      >
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: "" },
  image: { type: String, default: "" },
});

const placeholder = "https://via.placeholder.com/400x200?text=No+Image";
</script>

<style scoped>
.card {
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
  border-radius: 0.75rem;
  overflow: hidden;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.card-img-top {
  width: 100%;
  object-fit: cover;
}

.card-title {
  font-weight: 600;
  font-size: 1.25rem;
  color: #333;
  margin-bottom: 0.75rem;

  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-clamp: 2;
}
</style>
