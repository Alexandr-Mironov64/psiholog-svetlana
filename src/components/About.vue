<template>
  <section id="about" class="py-16 lg:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="relative order-2 lg:order-1">
          <div class="absolute inset-0 bg-[#F3EDE4] rounded-3xl -rotate-2"></div>
          <img :src="'./images/about.webp'" alt="Демонстрационный портрет женщины в кресле" loading="lazy" class="relative rounded-3xl shadow-lg w-full object-cover" />
        </div>
        <div class="order-1 lg:order-2">
          <span class="text-sm uppercase tracking-widest text-[#7D9B7D] font-medium">Обо мне</span>
          <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#3D3A35]">Светлана — ваш психолог</h2>
          <p class="mt-6 text-[#6B655D] leading-relaxed">
            Демонстрационные сведения, требуют подтверждения. Меня зовут Светлана. Я — практикующий психолог с более чем 10-летним опытом. Работаю с женщинами и мужчинами 30–45 лет, которые хотят лучше понимать себя, свои чувства и отношения.
          </p>
          <p class="mt-4 text-[#6B655D] leading-relaxed">
            Мой подход — бережный и безопасный. Я создаю пространство, где вы можете быть собой, говорить о сложном и находить опору. Вместе мы будем двигаться к тому, что для вас действительно важно.
          </p>
          <ul class="mt-8 space-y-3">
            <li v-for="item in points" :key="item" class="flex items-start gap-3 text-[#3D3A35]">
              <i class="fa-solid fa-circle-check text-[#7D9B7D] mt-1"></i>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const points = [
  'Высшее психологическое образование и регулярная супервизия',
  'Бережный, безопасный и безоценочный подход',
  'Онлайн и офлайн формат — как вам удобно',
  'Бережное отношение к вашей конфиденциальности',
]
</script>
