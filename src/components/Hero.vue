<template>
  <section id="top" class="relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span class="inline-flex items-center gap-2 rounded-full bg-[#EAF0E6] px-4 py-1.5 text-sm text-[#5F7A5F]">
            <i class="fa-solid fa-heart"></i>
            Психолог · онлайн и офлайн
          </span>
          <h1 class="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#3D3A35] leading-tight">
            Помогу вам вернуть <span class="text-[#7D9B7D]">внутреннее равновесие</span>
          </h1>
          <p class="mt-6 text-lg text-[#6B655D] leading-relaxed max-w-xl">
            Меня зовут Светлана. Я — психолог, и я помогаю женщинам и мужчинам 30–45 лет справляться с тревогой, налаживать отношения и находить свой путь. Тёплый и безопасный формат работы.
          </p>
          <div class="mt-8 flex flex-col sm:flex-row gap-4">
            <a href="#booking" class="inline-flex items-center justify-center gap-2 rounded-full bg-[#526e52] px-7 py-3.5 text-base font-medium text-white hover:bg-[#3f5b3f] transition-colors">
              <i class="fa-solid fa-calendar-check"></i>
              Записаться на консультацию
            </a>
            <a href="#services" class="inline-flex items-center justify-center gap-2 rounded-full border border-[#7D9B7D] px-7 py-3.5 text-base font-medium text-[#5F7A5F] hover:bg-[#EAF0E6] transition-colors">
              Узнать об услугах
            </a>
          </div>
          <p class="mt-8 text-sm">Показатели ниже демонстрационные и требуют подтверждения.</p><div class="mt-4 flex flex-wrap items-center gap-8 text-[#6B655D]">
            <div>
              <div class="font-serif text-2xl font-semibold text-[#3D3A35]">10+</div>
              <div class="text-sm">лет практики</div>
            </div>
            <div class="h-10 w-px bg-[#E7DED2]"></div>
            <div>
              <div class="font-serif text-2xl font-semibold text-[#3D3A35]">500+</div>
              <div class="text-sm">консультаций</div>
            </div>
            <div class="h-10 w-px bg-[#E7DED2]"></div>
            <div>
              <div class="font-serif text-2xl font-semibold text-[#3D3A35]">100%</div>
              <div class="text-sm">конфиденциально</div>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="absolute inset-0 bg-[#EAF0E6] rounded-3xl rotate-2"></div>
          <img :src="'./images/hero.webp'" alt="Демонстрационное изображение женщины, медитирующей дома" class="relative rounded-3xl shadow-lg w-full object-cover" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>
