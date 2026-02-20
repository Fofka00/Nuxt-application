<template>
  <div>
    <Header />
    <main class="home">
      <div class="main__content">
        <h1 class="home__title">ТЕСТОВОЕ ЗАДАНИЕ</h1>
        <NuxtLink to="/catalog" class="home__button">В каталог</NuxtLink>
      </div>
    </main>
    <Footer />
  </div>
</template>

<style lang="scss" scoped>
.home {
  display: flex;
  padding: 2rem 0rem;
  align-items: center;
  height: 717px;
  flex-wrap: wrap;
  margin: 0 auto;
  max-width: 1440px;

  &__rating {
    font-size: 2rem;
    margin-bottom: 1rem;
  }

  &__title {
    font-size: 64px;
    font-weight: 500;
    margin-bottom: 2rem;
  }


  &__button {
    display: inline-block;
    padding: 1rem 2rem;
    background-color: red;
    color: #fff;
    text-decoration: none;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.8;
    }
  }
  @media (max-width: 768px) {
    &__title{
    display: flex;
    flex-wrap: wrap;
    max-width: 200px;
    font-size: 26px;
    }
      padding: 20px;
  }
}
</style>