<template>
  <div class="container-fluid py-4">
    <!-- Page title -->
    <div class="mb-4">
      <h2 class="fw-bold">
        {{ isEdit ? "Update Article" : "Create Article" }}
      </h2>
      <p class="text-muted">
        {{
          isEdit
            ? "Update your article information."
            : "Compose a new article and publish it to your platform."
        }}
      </p>
    </div>

    <!-- Card -->
    <div class="card shadow-sm border-0">
      <div class="card-body p-4">
        <form @submit.prevent="submitForm">
          <fieldset :disabled="loading">
            <!-- Title -->
            <BaseInput
              label="Title *"
              type="text"
              placeholder="Title of the article"
              class="mb-2"
              v-model="form.title"
            />
            <div v-if="errorTitle" class="text-danger mb-3">
              {{ errorTitle }}
            </div>

            <!-- Category -->
            <div class="mb-2">
              <label class="form-label fw-semibold">
                Category <span class="text-danger">*</span>
              </label>
              <select
                class="form-select form-select-lg"
                v-model="form.categoryId"
              >
                <option disabled value="">Select category</option>
                <option
                  v-for="category in categoryStore.dataCategory"
                  :key="category.id"
                  :value="category.id"
                >
                  {{ category.name }}
                </option>
              </select>
            </div>
            <div v-if="errorCategory" class="text-danger mb-3">
              {{ errorCategory }}
            </div>

            <!-- Content -->
            <div class="mb-2">
              <label class="form-label fw-semibold">
                Content <span class="text-danger">*</span>
              </label>
              <textarea
                class="form-control"
                rows="6"
                placeholder="Write your article content here..."
                v-model="form.content"
              ></textarea>
            </div>
            <div v-if="errorContent" class="text-danger mb-3">
              {{ errorContent }}
            </div>

            <!-- Thumbnail -->
            <div class="mb-4">
              <label class="form-label fw-semibold">Thumbnail</label>
              <input
                type="file"
                class="form-control"
                ref="thumbnailInput"
                @change="handleFileChange"
                accept="image/*"
              />
            </div>

            <!-- Actions -->
            <div class="d-flex justify-content-end gap-2">
              <button
                type="button"
                class="btn btn-outline-secondary px-3 py-1"
                @click="resetForm"
              >
                Cancel
              </button>
              <button type="submit" class="btn btn-primary px-3 py-1">
                <span
                  v-if="loading"
                  class="spinner-border spinner-border-sm me-1"
                ></span>
                {{ isEdit ? "Update" : "Publish" }}
              </button>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { z } from "zod";
import api from "../../../../API/api";
import BaseInput from "@/components/ui/BaseInput.vue";
import { useCategoryStore } from "@/stores/category";

const route = useRoute();
const router = useRouter();
const categoryStore = useCategoryStore();

/* ------------------ MODE ------------------ */
const isEdit = computed(() => !!route.params.id);
const articleId = computed(() => route.params.id);

/* ------------------ STATE ------------------ */
const loading = ref(false);
const thumbnailInput = ref(null);

/* ------------------ FORM ------------------ */
const form = reactive({
  title: "",
  content: "",
  categoryId: "", // MUST be number later
  thumbnail: null,
});

/* ------------------ ERRORS ------------------ */
const errorTitle = ref("");
const errorContent = ref("");
const errorCategory = ref("");

/* ------------------ VALIDATION ------------------ */
const ArticleSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(10),
  categoryId: z.number().min(1),
});

/* ------------------ LOAD ARTICLE (EDIT) ------------------ */
const loadArticle = async () => {
  if (!isEdit.value) return;

  const res = await api.get(`/articles/${articleId.value}`);
  const article = res.data.data;

  form.title = article.title;
  form.content = article.content;

  // ✅ CRITICAL FIX (map correct field + force number)
  form.categoryId = Number(article.category_id ?? article.category?.id);
};

/* ------------------ MOUNTED (ORDER MATTERS) ------------------ */
onMounted(async () => {
  loading.value = true;

  // 1️⃣ Load categories FIRST
  await categoryStore.getcategory();

  // 2️⃣ THEN load article
  await loadArticle();

  loading.value = false;
});

/* ------------------ FILE ------------------ */
const handleFileChange = (e) => {
  form.thumbnail = e.target.files[0] || null;
};

/* ------------------ RESET ------------------ */
const resetForm = () => {
  form.title = "";
  form.content = "";
  form.categoryId = "";
  form.thumbnail = null;
  errorTitle.value = "";
  errorContent.value = "";
  errorCategory.value = "";
  if (thumbnailInput.value) thumbnailInput.value.value = null;
};

/* ------------------ SUBMIT ------------------ */
const submitForm = async () => {
  errorTitle.value = "";
  errorContent.value = "";
  errorCategory.value = "";

  const parsed = ArticleSchema.safeParse({
    title: form.title.trim(),
    content: form.content.trim(),
    categoryId: Number(form.categoryId),
  });

  if (!parsed.success) {
    const e = parsed.error.format();
    errorTitle.value = e.title?._errors[0] || "";
    errorContent.value = e.content?._errors[0] || "";
    errorCategory.value = e.categoryId?._errors[0] || "";
    return;
  }

  loading.value = true;

  try {
    let id = articleId.value;

    // UPDATE
    if (isEdit.value) {
      await api.put(`/articles/${id}`, parsed.data);
    }
    // CREATE
    else {
      const res = await api.post("/articles", parsed.data);
      id = res.data.data.id;
    }

    // THUMBNAIL (optional)
    if (form.thumbnail) {
      const fd = new FormData();
      fd.append("thumbnail", form.thumbnail);
      await api.post(`/articles/${id}/thumbnail`, fd);
    }

    router.push({ name: "MyArticles" });
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.spinner-border {
  width: 1rem;
  height: 1rem;
}
</style>
