<template>
  <header class="sticky top-0 z-50 bg-[#FAF6F1]/90 backdrop-blur border-b border-[#E7DED2]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <a href="#top" class="flex items-center gap-2">
          <span class="w-9 h-9 rounded-full bg-[#7D9B7D] flex items-center justify-center text-white text-lg font-semibold">С</span>
          <span class="font-serif text-lg sm:text-xl text-[#3D3A35] font-semibold">Светлана · психолог</span>
        </a>
        <nav class="hidden lg:flex items-center gap-8">
          <a v-for="item in nav" :key="item.href" :href="item.href" class="text-sm text-[#6B655D] hover:text-[#5F7A5F] transition-colors">{{ item.label }}</a>
        </nav>
        <button type="button" class="lg:hidden p-2" @click="open = !open" :aria-expanded="open" aria-controls="mobile-nav" aria-label="Меню">☰</button><a href="#booking" class="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#526e52] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#3f5b3f] transition-colors">
          <i class="fa-solid fa-calendar-check"></i>
          Записаться
        </a>
      </div>
      <nav v-if="open" id="mobile-nav" class="lg:hidden flex flex-col gap-4 py-5"><a v-for="item in nav" :key="item.href" :href="item.href" @click="open = false">{{ item.label }}</a><a href="#booking" @click="open = false">Записаться</a></nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
const nav = [
  { label: 'Услуги', href: '#services' },
  { label: 'Обо мне', href: '#about' },
  { label: 'Цены', href: '#prices' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Вопросы', href: '#faq' },
  { label: 'Контакты', href: '#contacts' },
]
</script>
