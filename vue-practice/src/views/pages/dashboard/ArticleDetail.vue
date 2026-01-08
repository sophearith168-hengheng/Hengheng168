<template>
  <div class="container my-5">
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border" role="status"></div>
    </div>

    <div
      v-else-if="article"
      class="card shadow-sm border-0 rounded-4 overflow-hidden"
    >
      <div class="position-relative">
        <div class="article-hero">
          <img
            :src="article.thumbnail"
            alt="Article image"
            class="hero-image"
          />
        </div>

        <!-- <span
          v-if="article.category"
          class="badge bg-warning text-dark position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill"
        >
          {{ article.category.name }}
        </span> -->
      </div>

      <div class="card-body p-4 p-md-5">
        <div class="d-flex align-items-center mb-3 gap-2">
          <img
            :src="article.creator?.avatar"
            class="rounded-circle"
            alt="Author"
            style="width: 40px; height: 40px"
          />
          <div>
            <div class="fw-semibold">
              {{ article.creator.firstName }}
              {{ article.creator.lastName }}
            </div>
            <small class="text-muted">
              Published on: {{ date(article.createdAt) }}
            </small>
          </div>
        </div>

        <h1 class="fw-bold mb-3">
          {{ article.title }}
        </h1>

        <p class="text-muted fs-5 lh-lg">
          {{ article.content }}
        </p>
      </div>
    </div>

    <div v-else class="text-center text-danger">Article not found</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import api from "../../../../API/api";
import { useDate } from "@/composable/dateformat";

const date = useDate().formatDate;

const route = useRoute();
const id = route.params.id;

const article = ref(null);
const loading = ref(false);

const getArticleDetail = async () => {
  loading.value = true;
  try {
    const res = await api.get(`/articles/${id}`);
    article.value = res.data.data;
  } catch (error) {
    console.error("Failed to fetch article detail", error);
  } finally {
    loading.value = false;
  }
};

onMounted(getArticleDetail);
</script>

<style scoped>
.article-hero {
  width: 100%;
  height: 420px;
  overflow: hidden;
  border-radius: 12px;
  margin-bottom: 24px;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.4s ease;
}

.article-hero:hover .hero-image {
  transform: scale(1.05);
}
</style>
