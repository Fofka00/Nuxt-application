<template>
  <div class="page">
    <Header />
    <main class="catalog">
      <h1 class="catalog__title">КАТАЛОГ</h1>

      <div class="catalog__grid">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>

      <LoadMoreButton
        v-if="hasMore || loading || error"
        :loading="loading"
        :error="!!error"
        :hasMore="hasMore"
        @load="loadMore"
        @retry="retry"
      />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'  
import type { Product, ProductsResponse } from '~/types/product'

const { data: initialData, error: initialError } = await useAsyncData<ProductsResponse>(
  'catalog-page-1',
  () => $fetch('https://test-task-api.tapir.ws/products?page=1&limit=16')
)

const products = ref<Product[]>(initialData.value?.products || [])
const currentPage = ref(1)
const totalPages = ref(initialData.value?.totalPages || 1)
const loading = ref(false)
const error = ref(initialError.value || null)


async function loadMore() {
  if (currentPage.value >= totalPages.value || loading.value) return

  loading.value = true
  error.value = null

  try {
    const nextPage = currentPage.value + 1
    const data = await $fetch<ProductsResponse>(
      `https://test-task-api.tapir.ws/products?page=${nextPage}&limit=16`
    )
    console.log('Новые товары:', data.products) 
    products.value.push(...data.products)
    currentPage.value = data.currentPage
    totalPages.value = data.totalPages
  } catch (err) {
    error.value = err
  } finally {
    loading.value = false
  }
}

async function retry() {
  error.value = null
  await loadMore()
}
const hasMore = computed(() => currentPage.value < totalPages.value)
</script>

<style lang="scss" scoped>
.catalog {
  max-width: 1320px;
  margin: 0 auto;
  padding: 2rem 1rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;

  &__title {
    font-size: 2.5rem;
    margin-bottom: 2rem;
    text-align: center;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr); 
    gap: 1.5rem;
    margin-bottom: 2rem;
    max-width: 1320px;
    margin: auto;
  }

  @media (max-width: 768px) {
    &__grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
    }
  }
}
</style>