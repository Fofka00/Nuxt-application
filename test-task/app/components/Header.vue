<template>
  <header class="header">
    <div class="header__container">
      <nav class="header__nav">
        <div class="header__logo"></div>
        <div class="header__links">
           <a href="#" class="header__link">Мужчинам</a>
           <a href="#" class="header__link">Женщинам</a>
           <a href="#" class="header__link">Каталог</a>
           <a href="#" class="header__link">Доставка</a>
          <a href="#" class="header__link">Блог</a>
           <a href="#" class="header__link">О нас</a>
        </div>
        
      </nav>
      <button class="header__burger" aria-label="Меню">☰</button>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  background-color: #fff;
  border-bottom: 1px solid #eaeaea;
  
  &__container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0rem;
    max-width: 1440px;
    margin: 0 auto;
  }

  &__nav {
    display: flex;
    gap: 2rem;
    align-items: center;
  }

  &__link {
    text-decoration: none;
    color: #000;
    font-size: 14px;
    font-weight: 400;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.7;
    }
  }

  &__burger {
    display: none;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: default;
    color: #000;
  }

  &__logo {
    width: 42px;
    height: 42px;
    background-color: red;
    margin-right: 323px
  }
  &__links {
    display: flex;
    gap: 40px;
    align-items: center;
    background-color: #F5F5F5;
    width: 590px;
    height: 40px;
    justify-content: center;
  }

  @media (max-width: 768px) {
    &__links {
      display: none;
    }
    &__burger {
      display: block;
    }
    &__logo {
      display: block;
      margin: 0;
    }
    .header {
        display: flex;
    }
    &__container {
        padding: 20px;
    }
  }
}
</style>