<template>
  <div v-if="modalShow">
    <div class="modal fade show" style="display: block">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ title }}</h5>
            <button class="btn-close" @click="emit('close')"></button>
          </div>

          <div class="modal-body">{{ message }}</div>

          <div class="modal-footer">
            <BaseButton backgroundColor="btn-secondary" @click="emit('close')">
              Cancel
            </BaseButton>
            <!-- <button class="btn btn-danger" @click="emit('confirm')">
              {{ confirmText }}
            </button> -->
            <BaseButton
              backgroundColor="btn-danger"
              :loading="loading"
              @click="emit('confirm')"
            >
              {{ loading ? "loading..... " : confirmText }}  
            </BaseButton>
          </div>
        </div>
      </div>
    </div>

    <div class="modal-backdrop fade show"></div>
  </div>
</template>

<script setup>
import BaseButton from "./BaseButton.vue";
import ButtunLoading from "./ButtunLoading.vue";
defineProps({
  modalShow: Boolean,
  title: String,
  message: String,
  confirmText: String,
  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["close", "confirm"]);
</script>
