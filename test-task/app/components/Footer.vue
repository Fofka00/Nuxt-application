<template>
  <footer class="footer">
    <div class="footer__container">
      <div class="footer__columns">
        <div class="footer__column">
          <h4 class="footer__column-title">Каталог</h4>
          <ul class="footer__list">
            <li><a href="#" class="footer__link">Все бренды</a></li>
            <li><a href="#" class="footer__link">Nike</a></li>
            <li><a href="#" class="footer__link">Adidas</a></li>
            <li><a href="#" class="footer__link">Puma</a></li>
            <li><a href="#" class="footer__link">New Balance</a></li>
          </ul>
        </div>
        <div class="footer__column">
          <h4 class="footer__column-title">Помощь</h4>
          <ul class="footer__list">
            <li><a href="#" class="footer__link">Доставка</a></li>
            <li><a href="#" class="footer__link">Заказ и оплата</a></li>
            <li><a href="#" class="footer__link">Обмен и Возврат</a></li>
            <li><a href="#" class="footer__link">F. A. Q.</a></li>
          </ul>
        </div>
        <div class="footer__column">
          <h4 class="footer__column-title">Информация</h4>
          <ul class="footer__list">
            <li><a href="#" class="footer__link">Преимущества</a></li>
            <li><a href="#" class="footer__link">Гарантия и безопасность</a></li>
            <li><a href="#" class="footer__link">Индивидуальный заказ</a></li>
            <li><a href="#" class="footer__link">Акции</a></li>
          </ul>
        </div>
        <div class="footer__column">
          <h4 class="footer__column-title">Компания</h4>
          <ul class="footer__list">
            <li><a href="#" class="footer__link">О нас</a></li>
            <li><a href="#" class="footer__link">Блог</a></li>
            <li><a href="#" class="footer__link">Отзывы</a></li>
            <li><a href="#" class="footer__link">Контакты</a></li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  background-color: #000000;
  border-top: 1px solid #eaeaea;
  padding: 2rem 1rem 1rem;
  min-height: 390px;

  &__container {
    max-width: 1440px;
    margin: 0 auto;
  }

  &__columns {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2rem;
    margin: 100px 0px;
  }

  &__column-title {
    font-weight: 600;
    margin-bottom: 1rem;
    font-size: 1rem;
    color: #6F6F6F;
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;

    li {
      margin-bottom: 0.5rem;
    }
  }

  &__link {
    text-decoration: none;
    color: #FFFFFF;
    font-size: 0.9rem;
    transition: color 0.2s;

    &:hover {
      color: #000;
    }
  }

  &__dimensions {
    text-align: center;
    font-size: 0.8rem;
    color: #888;
    border-top: 1px solid #ddd;
    padding-top: 1rem;
    margin-top: 1rem;
  }

  @media (max-width: 768px) {
    &__columns {
      grid-template-columns: 1fr;
      gap: 1.5rem;  
    }

    &__list li {
      margin-bottom: 0.5rem;
    }
  }
}
</style>