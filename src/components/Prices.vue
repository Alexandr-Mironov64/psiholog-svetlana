<template>
  <section id="prices" class="py-16 lg:py-24 bg-[#F3EDE4]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl mx-auto text-center">
        <span class="text-sm uppercase tracking-widest text-[#7D9B7D] font-medium">Цены</span>
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#3D3A35]">Стоимость консультаций</h2><p class="mt-3 text-sm">Демонстрационные цены, требуют подтверждения.</p>
        <p class="mt-4 text-[#6B655D]">Первая консультация — знакомство и определение запроса. Дальше — по формату.</p>
      </div>
      <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="price in prices" :key="price.title" class="bg-white rounded-2xl p-8 border border-[#E7DED2] flex flex-col hover:shadow-lg transition-shadow">
          <h3 class="font-serif text-xl font-semibold text-[#3D3A35] md:min-h-[3.5rem]">{{ price.title }}</h3>
          <div class="mt-4 font-serif text-4xl font-semibold text-[#5F7A5F]">{{ price.price }}</div>
          <p class="mt-2 text-sm text-[#6B655D]">{{ price.duration }}</p>
          <p class="mt-4 flex-1 text-[#6B655D] leading-relaxed">{{ price.text }}</p>
          <a href="#booking" class="mt-6 inline-flex items-center justify-center rounded-full border border-[#7D9B7D] px-6 py-3 text-sm font-medium text-[#5F7A5F] hover:bg-[#EAF0E6] transition-colors">
            Записаться
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const prices = [
  {
    title: 'Индивидуальная консультация',
    price: '3 500 ₽',
    duration: '50 минут',
    text: 'Работа с тревогой, выгоранием, самооценкой и внутренними конфликтами.',
  },
  {
    title: 'Семейная консультация',
    price: '5 000 ₽',
    duration: '80 минут',
    text: 'Консультация для пары или семьи — налаживаем взаимопонимание и доверие.',
  },
  {
    title: 'Профориентация',
    price: '4 000 ₽',
    duration: '60 минут',
    text: 'Определяем сильные стороны и подбираем подходящее направление в карьере.',
  },
]
</script>
