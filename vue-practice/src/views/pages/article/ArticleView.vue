<!-- <template>
  <div class="container my-5">
    <h3 class="mb-4">My Articles</h3>

    <BaseTable
      :headers="['Title', 'Category', 'Created At']"
      :fields="['title', 'categoryName', 'createdAt']"
      :items="articles"
      @view="viewArticle"
      @edit="editArticle"
      @delete="deleteArticle"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../../../../API/api";
import BaseTable from "@/components/ui/BaseTable.vue";
import { useDate } from "@/composable/dateformat";

const date = useDate().formatDate;

const router = useRouter();
const articles = ref([]);

const getMyArticles = async () => {
  const res = await api.get(
    "/articles/own?search=&_page=1&_per_page=10&sortBy=createdAt&sortDir=asc"
  );
  articles.value = res.data.data.items.map((a) => ({
    ...a,
    categoryName: a.category?.name || "N/A",
    createdAt: date(a.createdAt),
  }));
};

onMounted(getMyArticles);

const viewArticle = (id) => {
  router.push({ name: "ArticleDetail", params: { id } });
};

const editArticle = (id) => {
  router.push({ name: "ArticleEdit", params: { id } });
};

const deleteArticle = async (id) => {
  if (!confirm("Delete this article?")) return;
  await api.delete(`/articles/${id}`);
  getMyArticles();
};
</script> -->
<template>
  <div class="container my-5">
    <h3 class="mb-4">My Articles</h3>

    <router-link :to="{ name: 'CreateArticle' }" class="btn btn-primary mb-3">
      Create Article
    </router-link>

    <BaseTable :columns="columns" :rows="rows">
      <template #actions="{ row }">
        <button
          class="btn btn-sm btn-outline-primary me-2"
          @click="viewArticle(row.id)"
        >
          View
        </button>

        <button
          class="btn btn-sm btn-outline-warning me-2"
          @click="editArticle(row.id)"
        >
          Edit
        </button>

        <button
          class="btn btn-sm btn-outline-danger"
          @click="openDeleteModal(row)"
        >
          Delete
        </button>
      </template>
    </BaseTable>

    <!-- Delete Modal -->
    <BaseModal
      :modalShow="showDeleteModal"
      title="Delete Article"
      :message="`Are you sure you want to delete '${selectedTitle}'?`"
      confirmText="Delete"
      :loading="deleting"
      @close="closeDeleteModal"
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../../../../API/api";
import BaseTable from "@/components/ui/BaseTable.vue";
import BaseModal from "@/components/ui/modalLogout.vue";
import { useDate } from "@/composable/dateformat";

const router = useRouter();
const date = useDate().formatDate;

const rows = ref([]);
const columns = [
  { key: "id", label: "ID" },
  { key: "thumbnail", label: "Thumbnail" },
  { key: "title", label: "Title" },
  { key: "category", label: "Category" },
  { key: "createdAt", label: "Created At" },
  { key: "actions", label: "Actions" },
];

// modal state
const showDeleteModal = ref(false);
const deleting = ref(false);
const selectedId = ref(null);
const selectedTitle = ref("");

// fetch articles
const getMyArticles = async () => {
  const res = await api.get(
    "/articles/own?search=&_page=1&_per_page=10&sortBy=createdAt&sortDir=asc"
  );

  rows.value = res.data.data.items.map((a) => ({
    ...a,
    createdAt: date(a.createdAt),
  }));
};

onMounted(getMyArticles);

// navigation
// const viewArticle = (id) => {
//   router.push({ name: "ArticleDetail", params: { id } });
// };

// const editArticle = (id) => {
//   router.push({ name: "ArticleEdit", params: { id } });
// };

// delete modal
const openDeleteModal = (row) => {
  selectedId.value = row.id;
  selectedTitle.value = row.title;
  showDeleteModal.value = true;
};

const closeDeleteModal = () => {
  showDeleteModal.value = false;
  selectedId.value = null;
  selectedTitle.value = "";
};

const confirmDelete = async () => {
  try {
    deleting.value = true;
    await api.delete(`/articles/${selectedId.value}`);
    closeDeleteModal();
    getMyArticles();
  } finally {
    deleting.value = false;
  }
};
</script>
