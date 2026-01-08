<template>
  <div class="container-fluid py-4">
    <!-- Page title -->
    <div class="mb-4">
      <h2 class="fw-bold">Create Article</h2>
      <p class="text-muted">
        Compose a new article and publish it to your platform.
      </p>
    </div>

    <!-- Card -->
    <div class="card shadow-sm border-0">
      <div class="card-body p-4">
        <!-- Form -->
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
                <option selected disabled value="">Select category</option>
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
                Publish
              </button>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useCategoryStore } from "@/stores/category";
import BaseInput from "@/components/ui/BaseInput.vue";
import { z } from "zod";
import api from "../../../../API/api";
import router from "@/router";

const categoryStore = useCategoryStore();
const loading = ref(false);

// Form state
const form = reactive({
  title: "",
  content: "",
  categoryId: "",
  thumbnail: null,
});

// Error messages
const errorTitle = ref("");
const errorContent = ref("");
const errorCategory = ref("");

// Load categories on mount
onMounted(async () => {
  loading.value = true;
  await categoryStore.getcategory();
  loading.value = false;
});

// File input
const thumbnailInput = ref(null);
function handleFileChange(event) {
  const file = event.target.files[0];
  form.thumbnail = file || null;
}

// Reset form
function resetForm() {
  form.title = "";
  form.content = "";
  form.categoryId = "";
  form.thumbnail = null;
  errorTitle.value = "";
  errorContent.value = "";
  errorCategory.value = "";
  if (thumbnailInput.value) thumbnailInput.value.value = null;
}

// Zod validation
const ArticleSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must not exceed 200 characters"),
  content: z.string().min(10, "Content must be at least 10 characters long"),
  categoryId: z.number().min(1, "Category is required"),
});

// Submit handler
const submitForm = async () => {
  errorTitle.value = "";
  errorContent.value = "";
  errorCategory.value = "";

  const result = ArticleSchema.safeParse({
    title: form.title.trim(),
    content: form.content.trim(),
    categoryId: Number(form.categoryId),
  });

  if (!result.success) {
    const formatted = result.error.format();
    errorTitle.value = formatted.title?._errors[0] || "";
    errorContent.value = formatted.content?._errors[0] || "";
    errorCategory.value = formatted.categoryId?._errors[0] || "";
    return;
  }

  loading.value = true;

  try {
    // Step 1: Create article
    const articleRes = await api.post("/articles", {
      title: form.title.trim(),
      content: form.content.trim(),
      categoryId: Number(form.categoryId),
    });

    const articleId = articleRes.data.data.id;

    // Step 2: Upload thumbnail if exists
    if (form.thumbnail) {
      const formData = new FormData();
      formData.append("thumbnail", form.thumbnail, form.thumbnail.name);

      await api.post(`/articles/${articleId}/thumbnail`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    }

    router.push({ name: "ArticleView" });
    resetForm();
  } catch (err) {
    console.error(err.response?.data || err);
    alert("Failed to publish article. Check console for details.");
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
