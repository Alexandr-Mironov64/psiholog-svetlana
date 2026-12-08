<template>
  <section id="faq" class="py-16 lg:py-24 bg-[#F3EDE4]">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <span class="text-sm uppercase tracking-widest text-[#7D9B7D] font-medium">FAQ</span>
        <h2 class="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#3D3A35]">Частые вопросы</h2>
      </div>
      <div class="mt-10 space-y-4">
        <div v-for="(item, idx) in faq" :key="idx" class="bg-white rounded-2xl border border-[#E7DED2] overflow-hidden">
          <button @click="toggle(idx)" :aria-expanded="open === idx" class="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
            <span class="font-medium text-[#3D3A35]">{{ item.q }}</span>
            <i :class="['fa-solid', open === idx ? 'fa-chevron-up' : 'fa-chevron-down', 'text-[#7D9B7D]']"></i>
          </button>
          <div v-if="open === idx" class="px-6 pb-5 text-[#6B655D] leading-relaxed">{{ item.a }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const open = ref<number | null>(0)
function toggle(idx: number) {
  open.value = open.value === idx ? null : idx
}
const faq = [
  {
    q: 'Как проходит первая консультация?',
    a: 'Первая консультация — это знакомство. Мы обсудим ваш запрос, я задам вопросы, чтобы лучше понять ситуацию, и мы вместе определим дальнейший план работы.',
  },
  {
    q: 'Работаете ли вы онлайн?',
    a: 'Да. Я работаю как онлайн (по видеосвязи), так и офлайн. Выбирайте тот формат, который вам комфортнее.',
  },
  {
    q: 'Сколько длится курс терапии?',
    a: 'Всё индивидуально. Кому-то достаточно нескольких встреч, а кому-то нужна более длительная работа. Мы вместе определим подходящий темп.',
  },
  {
    q: 'Это конфиденциально?',
    a: 'Абсолютно. Всё, что вы рассказываете на консультации, остаётся строго между нами. Это основа безопасной работы.',
  },
  {
    q: 'Как записаться на консультацию?',
    a: 'Это демонстрационный сайт: форма и квиз не отправляют заявки, контакты специалиста не подтверждены.',
  },
]
</script>
