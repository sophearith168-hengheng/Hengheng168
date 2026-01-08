<template>
  <div>
    <h1 class="text-center mt-5">Welcome to Dashboard</h1>

    <div class="container mt-4">
      <div class="row">
        <div
          class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4"
          v-for="article in articles"
          :key="article.id"
        >
          <BaseCard class="h-100" @click="handleDetail(article.id)">
            <img
              v-if="article.thumbnail"
              :src="article.thumbnail"
              class="img-fluid mb-2 card-img-top"
              alt="Thumbnail"
            />
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{ article.title }}</h5>
              <p class="card-text flex-grow-1">{{ article.content }}</p>
              <small class="text-muted"
                >By {{ article.creator.firstName }}
                {{ article.creator.lastName }}</small
              >
            </div>
          </BaseCard>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import BaseCard from "@/components/ui/BaseCard.vue";
import { onMounted, ref } from "vue";
import api from "../../../../API/api";
import { id } from "zod/v4/locales";
import { useRouter } from "vue-router";

const router = useRouter();

const articles = ref([]);

// Fetch articles
const getAllArticles = async () => {
  try {
    const res = await api.get(
      "/articles?search=&_page=1&_per_page=100&sortBy=content&sortDir=asc"
    );
    articles.value = res.data.data.items;
    console.log(articles.value);
  } catch (error) {
    console.error("Failed to fetch articles:", error);
  }
};

onMounted(() => {
  getAllArticles();
});

const handleDetail = (id) => {
  router.push({ name: "ArticleDetail", params: { id } });
};
</script>

<style scoped>
.card-title {
  font-weight: 600;
  font-size: 1.25rem;
  color: #333;
  margin-bottom: 0.75rem;

  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-clamp: 2; /* Future-proof */
}
.card-text {
  flex-grow: 1;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-clamp: 2; /* Future-proof */
}
</style>
