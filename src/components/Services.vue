<template>
  <section id="services" class="py-16 lg:py-24 bg-[#F3EDE4]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl mx-auto text-center">
        <span class="text-sm uppercase tracking-widest text-[#7D9B7D] font-medium">Услуги</span>
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#3D3A35]">С чем я работаю</h2>
        <p class="mt-4 text-[#6B655D]">Три направления, в которых я помогаю людям чувствовать себя лучше и жить осознаннее.</p>
      </div>
      <img :src="'./images/consultation.webp'" alt="Демонстрационная сцена беседы в саду" loading="lazy" class="mt-10 w-4/5 max-w-xl mx-auto rounded-3xl" /><div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="service in services" :key="service.title" class="bg-white rounded-2xl p-8 border border-[#E7DED2] flex flex-col hover:shadow-lg transition-shadow">
          <div class="w-14 h-14 rounded-2xl bg-[#EAF0E6] flex items-center justify-center text-[#5F7A5F] text-2xl">
            <i :class="service.icon"></i>
          </div>
          <h3 class="mt-6 font-serif text-xl font-semibold text-[#3D3A35]">{{ service.title }}</h3>
          <p class="mt-3 flex-1 text-[#6B655D] leading-relaxed">{{ service.text }}</p>
          <a href="#booking" class="mt-6 inline-flex items-center gap-2 text-[#5F7A5F] font-medium hover:text-[#3D3A35] transition-colors">
            Записаться <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const services = [
  {
    icon: 'fa-solid fa-user',
    title: 'Индивидуальная психотерапия',
    text: 'Работа один на один с тревогой, выгоранием, неуверенностью и внутренними конфликтами. Помогаю разобраться в себе и вернуть опору.',
  },
  {
    icon: 'fa-solid fa-people-roof',
    title: 'Семейное консультирование',
    text: 'Помогаю парам и семьям слышать друг друга, разрешать конфликты и выстраивать тёплые, доверительные отношения.',
  },
  {
    icon: 'fa-solid fa-compass',
    title: 'Профориентация',
    text: 'Помогаю понять свои сильные стороны, найти призвание и выбрать путь, который приносит радость и реализацию.',
  },
]
</script>
