<template>
  <div class="bg-[#FAF6F1] text-[#3D3A35] min-h-screen">
    <div class="bg-[#e8eee5] text-center px-4 py-2 text-sm">Демонстрационный сайт. Заявки не принимаются и данные не отправляются. Фотографии и сведения о специалисте демонстрационные.</div>
    <Header />
    <main v-if="page === 'home'"><Hero/><Services/><About/><Prices/><Reviews/><FAQ/><Quiz/><BookingForm/><Contacts/></main>
    <main v-else class="legal max-w-3xl mx-auto px-5 py-16">
      <a href="#top">← На главную</a>
      <h1 class="font-serif text-3xl font-semibold mt-6">{{ page === 'privacy' ? 'Политика обработки персональных данных' : 'Согласие на обработку персональных данных' }}</h1>
      <p class="mt-6 font-semibold">Шаблон для демонстрации. Не готов к публикации: заполните реквизиты и проверьте текст со специалистом.</p>
      <p class="mt-5">Оператор: [наименование или ФИО], адрес: [адрес], контакт: [email].</p>
      <p class="mt-4">Цель обработки: [указать цель]. Состав данных: [указать данные]. Действия, правовые основания, сроки хранения и порядок отзыва согласия: [заполнить после определения фактической работы сайта].</p>
      <p class="mt-4">В текущей демонстрационной версии формы не передают и не сохраняют введённые данные.</p>
    </main>
    <Footer />
  </div>
</template>
<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import Header from './components/Header.vue'; import Hero from './components/Hero.vue'; import Services from './components/Services.vue'; import About from './components/About.vue'; import Prices from './components/Prices.vue'; import Reviews from './components/Reviews.vue'; import FAQ from './components/FAQ.vue'; import Quiz from './components/Quiz.vue'; import BookingForm from './components/BookingForm.vue'; import Contacts from './components/Contacts.vue'; import Footer from './components/Footer.vue'
const hash = ref(location.hash)
const page = computed(() => hash.value === '#/privacy' ? 'privacy' : hash.value === '#/consent' ? 'consent' : 'home')
async function updateHash() {
  const wasLegal = page.value !== 'home'
  hash.value = location.hash
  if (wasLegal && !['#/privacy', '#/consent'].includes(hash.value)) {
    await nextTick()
    const target = document.getElementById(hash.value.slice(1))
    if (target) target.scrollIntoView()
  } else if (page.value !== 'home') window.scrollTo(0, 0)
}
onMounted(() => window.addEventListener('hashchange', updateHash))
onUnmounted(() => window.removeEventListener('hashchange', updateHash))
</script>
