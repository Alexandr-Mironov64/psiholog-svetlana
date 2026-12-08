<template>
  <section id="reviews" class="py-16 lg:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl mx-auto text-center">
        <span class="text-sm uppercase tracking-widest text-[#7D9B7D] font-medium">Отзывы</span>
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#3D3A35]">Что говорят клиенты</h2><p class="mt-3 text-sm">Демонстрационные отзывы, их подлинность не подтверждена.</p>
      </div>
      <div class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="review in reviews" :key="review.name" class="bg-white rounded-2xl p-8 border border-[#E7DED2] flex flex-col">
          <div class="flex gap-1 text-[#D9A08A]">
            <i v-for="n in 5" :key="n" class="fa-solid fa-star"></i>
          </div>
          <p class="mt-4 text-[#6B655D] leading-relaxed flex-1">«{{ review.text }}»</p>
          <div class="mt-6 flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-[#EAF0E6] flex items-center justify-center text-[#5F7A5F] font-semibold">{{ review.initials }}</div>
            <div>
              <div class="font-medium text-[#3D3A35]">{{ review.name }}</div>
              <div class="text-sm text-[#6B655D]">{{ review.service }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const reviews = [
  {
    name: 'Анна',
    initials: 'А',
    service: 'Индивидуальная психотерапия',
    text: 'Светлана помогла мне справиться с тревогой и выгоранием. Я наконец-то снова чувствую себя собой. Очень бережный и тёплый подход.',
  },
  {
    name: 'Дмитрий',
    initials: 'Д',
    service: 'Профориентация',
    text: 'Помогла разобраться, чего я на самом деле хочу от карьеры. Через несколько месяцев я сменил работу и стал значительно счастливее.',
  },
  {
    name: 'Мария и Сергей',
    initials: 'М',
    service: 'Семейное консультирование',
    text: 'Мы пришли с кризисом в отношениях. Светлана помогла нам снова услышать друг друга. Спасибо за поддержку и профессионализм.',
  },
]
</script>
