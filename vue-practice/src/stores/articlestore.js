import { defineStore } from "pinia";
import axios from "axios";
import { ref } from "vue";
import api from "../../API/api";

export const useArticleStore = defineStore("article", () => {
  let title = ref("Create New Article");
  let btn = ref("publish");

  return { title, btn };
});
