<template>
  <div class="load-more">
    <button
      v-if="!loading && !error && hasMore"
      @click="$emit('load')"
      class="load-more__button"
    >
      Показать ещё
    </button>
    <div v-else-if="loading" class="load-more__loading">
      Загрузка...
    </div>
    <div v-else-if="error" class="load-more__error">
      <span class="load-more__error-message">Произошла ошибка, попробуйте позже</span>
      <button @click="$emit('retry')" class="load-more__retry">Повторить</button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  loading: boolean
  error: boolean
  hasMore: boolean
}>()

defineEmits<{
  (e: 'load'): void
  (e: 'retry'): void
}>()
</script>

<style lang="scss" scoped>
.load-more {
  text-align: center;
  margin: 110px 0;
  border: 1px solid black;

  &__button {
    background: none;
    border: none;
    font-size: 1rem;
    color: #000;
    cursor: pointer;
    padding: 10px 24px;

    &:hover {
      text-decoration: none;
      opacity: 0.7;
    }
  }

  &__loading {
    font-size: 1rem;
    color: #666;
  }

  &__error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }

  &__error-message {
    color: #d32f2f;
  }

  &__retry {
    background: none;
    border: 1px solid #000;
    border-radius: 4px;
    padding: 0.5rem 1rem;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      background: #000;
      color: #fff;
    }
  }
  @media (max-width: 768px) {
     margin: 40px 0;
  }
}
</style>