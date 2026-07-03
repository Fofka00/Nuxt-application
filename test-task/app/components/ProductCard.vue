<template>
  <a href="#" class="product-card">
    <img :src="product.image" :alt="product.name" class="product-card__image" @error="handleImageError">
    <div class="product-card__info">
      <div class="product-card__installment">
        <p class="product-card__price">{{ formatPrice(product.price) }} ₽</p>
        <p class="product-card__pinstallment">{{ formatPrice(halfPrice) }} ₽ x 2</p>
      </div>
      <div class="product-card__name">{{ product.name }}</div>
    </div>
    <button class="product-card__favorite" aria-label="В избранное">♡</button>
  </a>
</template>

<script setup lang="ts">
import type { Product, ProductsResponse } from '~~/types/product'

const props = defineProps<{ product: Product }>()
const halfPrice = Math.ceil(props.product.price / 2)
const handleImageError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.src = '/placeholder.jpg' 
}

const formatPrice = (p: number) =>
  p.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
</script>

<style lang="scss" scoped>
.product-card {
  display: flex;
  flex-direction: column;
  position: relative;
  text-decoration: none;
  color: inherit;
  overflow: hidden;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  &__image {
    width: 100%;
    object-fit: cover;
    max-height: 180px;
  }

  &__installment {
    font-size: 0.9rem;
    color: #666;
    margin: 0.25rem 0;
    display: flex;
    gap: 10px;
    max-height: 17px;
  }

  &__name {
    font-size: 1rem;
  }
  &__pinstallment {
    display: flex;
    align-items: center;
    background-color: black;
    color: white;
    padding: 4px;
    margin: 0;
  }
  &__price {
    display: flex;
    font-size: 24px;
    font-weight: 500;
    margin: 0;
    align-items: center;
    color: black;
  }


  &__favorite {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    background: transparent;
    border: none;
    cursor: default;
    color: #333;
    font-size: 40px;
    line-height: 1;
    padding: 0;
    &:hover {
      background: #f0f0f0;
    }
  }
  @media (max-width: 768px) {
    &__installment{
    max-height: 80px;
    flex-wrap: wrap;
    }
    &__image {
        max-height: 93px;
    }
  }

}
</style>