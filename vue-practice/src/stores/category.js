import { defineStore } from "pinia";
import axios from "axios";
import { ref } from "vue";
import api from "../../API/api";

export const useCategoryStore = defineStore("category", () => {
  const dataCategory = ref(null);
  const getcategory = async () => {
    let res = await api.get("/categories?_per_page=100");
    dataCategory.value = res.data.data.items;
    console.log(dataCategory.value);
  };

  return { getcategory , dataCategory };
});
