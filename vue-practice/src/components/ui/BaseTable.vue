<template>
  <table class="table align-middle">
    <thead>
      <tr>
        <th v-for="col in columns" :key="col.key">
          {{ col.label }}
        </th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="row in rows" :key="row.id">
        <td v-for="col in columns" :key="col.key">
          <!-- Thumbnail -->
          <img
            v-if="col.key === 'thumbnail'"
            :src="row[col.key]"
            alt="thumbnail"
            width="60"
            height="60"
            class="rounded"
          />

          <!-- Actions slot -->
          <template v-else-if="col.key === 'actions'">
            <slot name="actions" :row="row" />
          </template>

          <!-- Category -->
          <template v-else-if="col.key === 'category'">
            {{ row[col.key]?.name || "No Category" }}
          </template>

          <!-- Created At -->
          <template v-else-if="col.key === 'createdAt'">
            {{ formatDate(row[col.key]) }}
          </template>

          <!-- Default -->
          <template v-else>
            {{ row[col.key] }}
          </template>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import { useDate } from "@/composable/dateformat";

const formatDate = useDate().formatDate;

defineProps({
  columns: {
    type: Array,
    required: true,
  },
  rows: {
    type: Array,
    required: true,
  },
});
</script>
