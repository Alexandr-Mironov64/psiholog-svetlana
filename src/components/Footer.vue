<template>
  <footer class="bg-[#3D3A35] text-[#F3EDE4] py-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div class="flex items-center gap-2">
          <span class="w-9 h-9 rounded-full bg-[#7D9B7D] flex items-center justify-center text-white text-lg font-semibold">С</span>
          <span class="font-serif text-xl font-semibold">Светлана · психолог</span>
        </div>
        <div class="flex flex-wrap justify-center items-center gap-6 text-sm">
          <a href="#services" class="hover:text-white transition-colors">Услуги</a>
          <a href="#about" class="hover:text-white transition-colors">Обо мне</a>
          <a href="#prices" class="hover:text-white transition-colors">Цены</a>
          <a href="#contacts" class="hover:text-white transition-colors">Контакты</a>
        </div>
        <div class="flex flex-wrap justify-center gap-4 text-sm"><a href="#/privacy">Политика обработки данных</a><a href="#/consent">Согласие на обработку данных</a></div><div class="text-sm text-[#C9C0B4]">© {{ year }} Светлана. Все права защищены.</div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>
