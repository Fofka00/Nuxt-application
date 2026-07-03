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
import { computed, ref } from 'vue'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Nike Air Max Pulse “Black”',
    price: 14990,
    image: 'https://img.poizon.ru/8yCa_xQB6Yvwqe1qvxgXW4bUYNU2YM1QZvHGCkdiR0I/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDI0MTAyNS80NjYyYjg0ZjY3MzY0YzZiYWE3NWY2MTA4Nzk1OTJhNi5qcGc'
  },
  {
    id: 2,
    name: 'Adidas Samba OG “White”',
    price: 8990,
    image: 'https://img.poizon.ru/T43rZi5SqLOpBRPE95yAnPcVD96Kdyb9JUeeQNvQ2TE/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDI0MDMyMS81NTlmNDZmMDQwN2I0MDI5YTg0ZjNmN2RiMTE5MWE4Yy5qcGc'
  },
  {
    id: 3,
    name: 'New Balance 990v6 “Grey”',
    price: 18500,
    image: 'https://img.poizon.ru/8-vciAQsoof_lmEPpDHxI8B_BHlEzZMRb6MpRkZOx14/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDI0MDkwMi85NWYwMjhjMTQwODU0OWIzODM0ODhhMzVjYjA1OTdhOS5wbmc'
  },
  {
    id: 4,
    name: 'Puma Suede Classic “Black”',
    price: 7990,
    image: 'https://img.poizon.ru/C5deU-guxESoPq97Zb1_1X4MP9GQ1kdsLrKP8Qzm_No/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDI0MDYyMS83NmRkNjE3MTZjNzM0MmExYjU1ODA0NzJjZTAwZWM0OC5qcGc'
  },
  {
    id: 5,
    name: 'Nike Dunk Low “Panda”',
    price: 12990,
    image: 'https://img.poizon.ru/Tt4RQYKSWFEg__9uep24AutosYajNTumyYK7bVI8VHA/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDI0MDUwNS83ZWY4ODQ1NWM0MWQ0NWQ0OWY1NTg0YWEyNjgzZWUzZi5qcGc'
  },
  {
    id: 6,
    name: 'Adidas Gazelle Indoor “Blue”',
    price: 11200,
    image: 'https://img.poizon.ru/GjcvuIevHlI5y5RxqVSRPvgfWSqZMQ9PSoqolNUVty4/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDIzMDYwNS8xZDkxZjM4YzJjMzE0M2JiYTk2ZjA0ODFkZTk3NjY5Zi5qcGc'
  },
  {
    id: 7,
    name: 'New Balance 574 “Classic Navy”',
    price: 9500,
    image: 'https://img.poizon.ru/kAnftSKpJAOTi6lVZ9k4R18v4Ero88BCkSWH3AxrZDM/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDIzMDcwNy85YTdlNDU3NmM3ODM0NjI1YmUyZWI3OTJlODBlODZiMy5qcGc'
  },
  {
    id: 8,
    name: 'Puma RS-X “Mirage”',
    price: 13400,
    image: 'https://img.poizon.ru/Gwyo47yELkxPaq2wiQKi-uzn7NnBD28nFYKeHlVlsK8/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDIzMDYwOC9jZDNlOTVjM2FiNzA0ZGFkYTJjOTU2MzM1Nzk5ZWUwMy5qcGc'
  },
  {
    id: 9,
    name: 'Nike Air Force 1 “White”',
    price: 11990,
    image: 'https://img.poizon.ru/sVnKrHdvL9SAHh537U11lbNR7dfwqdUs4rtC8GnQQGY/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDIzMDcyMS9mMTIxM2VkYjY1ZTI0YTM3YjM5ZWVlYjFiM2Y3NDIwZi5qcGc'
  },
  {
    id: 10,
    name: 'Adidas Ultraboost “Light”',
    price: 16990,
    image: 'https://img.poizon.ru/dU0gpQCyNotWflowIE57xjLIjA9UuOZ9rm8_mxvE47M/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDIzMDMwMS9mYzZlMmZjNDMyMjI0MGU2ODUwYWQ5ZjA3OGE4ZDk1MC5qcGc'
  },
  {
    id: 11,
    name: 'New Balance 327 “Green”',
    price: 10400,
    image: 'https://img.poizon.ru/-BVRubL8eAFNKv-HO810N3IwPcMtAyZN8w75NCEDl9w/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDI0MDcxOC8wMGZiYmI1NmQ5MTc0NTJhYWY3NTMxNTAwNmQ0YWM0My5qcGc'
  },
  {
    id: 12,
    name: 'Puma Future Rider “Play”',
    price: 8800,
    image: 'https://img.poizon.ru/m-KqInUt1rK6cuM36JUl52y1LdNJ1yRwsQkNsPnldVQ/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDIyMDcwNS9lM2Q4ZjhiNGE1NjU0MzFhODE2MjVlYWMyOWNlMTc3OC5qcGc'
  },
  {
    id: 13,
    name: 'Nike Air Max 90 “Infrared”',
    price: 13990,
    image: 'https://img.poizon.ru/7lDFX4emcQis8zFtC4s9HMWAFItjuhb3L4tAbNJAPAo/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDIzMDcwNy9iNDQ1YTkzNTI3MzE0ZGMxYWRiYmNlNTBiYTE2Njg3ZS5qcGc'
  },
  {
    id: 14,
    name: 'Adidas Campus 00s “Core Black”',
    price: 12400,
    image: 'https://img.poizon.ru/2_rcBTIAha7g8HqhnzyDHvylJlM7tTrFIM7YUKMNIxc/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDI0MDMwNy83ODljNjg4MTQ3ZWI0MTEwOTI1NzUzMGViZDBkYTk4YS5wbmc'
  },
  {
    id: 15,
    name: 'New Balance 1906R “Silver”',
    price: 16350,
    image: 'https://img.poizon.ru/u2ePDJsgi9pOti5hAU93VA_frjxCqnzTU61nlYoF7sg/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L3Byby1pbWcvb3JpZ2luLWltZy8yMDI0MDcyOC9kMzc5ZjQyYjljZGM0NDExYmFjZGNmNGVlNjM1Y2FkMC5qcGc'
  },
  {
    id: 16,
    name: 'Puma Cali Sport “White”',
    price: 9200,
    image: 'https://img.poizon.ru/QljI84WOtOznMC53TvLyA577Jnyf942_cSZWN5UxNLQ/w:717/g:no/el:1/q:100/aHR0cHM6Ly9zdGF0aWMucG9pem9uLnJ1L2h0dHBzOi8vcWluaXUuZGV3dWNkbi5jb20vRnBwSmNGNmtIMDN2SlYtRWJlR0VoQzBReVVqMg'
  }
];


const products = ref<Product[]>(mockProducts)
const currentPage = ref(1)
const totalPages = ref(1) 
const loading = ref(false)
const error = ref(null)


async function loadMore() {

}

async function retry() {

}


const hasMore = computed(() => currentPage.value < totalPages.value)
</script>

<style lang="scss" scoped>
.catalog {
  max-width: 1320px;
  margin: 0 auto;
  padding: 0.5rem 1rem 2rem; 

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
  }

  @media (max-width: 768px) {
    &__grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
    }
  }

  @media (max-width: 768px) {
    &__grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
    }


  }
}
</style>