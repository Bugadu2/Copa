<template>

<div class="sticker-grid">
  <StickerCard
    v-for="item in stickers"
    :key="item.id"
    :sticker="item"
    @toggle="$emit('toggle', $event)"
    @favorite="$emit('favorite', $event)"
  />
</div>

</template>

<script setup>
import StickerCard from "./StickerCard.vue";

defineProps({
  stickers: Array
});
defineEmits(['toggle','favorite'])

</script>

<style scoped>
.sticker-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
  padding: 16px;
  background: linear-gradient(135deg, #f5f5f5 0%, rgba(255, 215, 0, 0.05) 100%);
}

@media (max-width: 768px) {
  .sticker-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 12px;
    padding: 12px;
  }
}
</style>

