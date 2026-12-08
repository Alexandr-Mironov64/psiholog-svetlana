<template>
  <section id="quiz" class="py-16 lg:py-24">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white rounded-3xl border border-[#E7DED2] shadow-sm p-8 sm:p-12">
        <template v-if="!done">
          <div class="text-center">
            <span class="text-sm uppercase tracking-widest text-[#7D9B7D] font-medium">Квиз</span>
            <h2 class="mt-3 font-serif text-3xl font-semibold text-[#3D3A35]">Подберите услугу за 1 минуту</h2>
            <p class="mt-3 text-[#6B655D]">Ответьте на несколько вопросов — я порекомендую подходящее направление.</p>
          </div>
          <div class="mt-8">
            <p class="mb-3 text-sm font-medium text-[#5F7A5F]" aria-live="polite">Вопрос {{ step + 1 }} из {{ steps.length }}</p>
            <div class="flex items-center gap-2 mb-6">
              <div v-for="n in steps.length" :key="n" :class="['h-2 flex-1 rounded-full', n <= step + 1 ? 'bg-[#7D9B7D]' : 'bg-[#E7DED2]']"></div>
            </div>
            <h3 class="font-serif text-xl font-semibold text-[#3D3A35]">{{ currentStep.question }}</h3>
            <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button v-for="opt in currentStep.options" :key="opt.value" @click="answer(opt.value)" class="text-left px-5 py-4 rounded-xl border border-[#E7DED2] hover:border-[#7D9B7D] hover:bg-[#EAF0E6] transition-colors">
                {{ opt.label }}
              </button>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="text-center">
            <div class="w-16 h-16 mx-auto rounded-full bg-[#EAF0E6] flex items-center justify-center text-[#5F7A5F] text-2xl">
              <i class="fa-solid fa-heart"></i>
            </div>
            <h2 class="mt-6 font-serif text-2xl font-semibold text-[#3D3A35]">Рекомендую вам: {{ recommended }}</h2>
            <p class="mt-3 text-[#6B655D]">Демонстрационный режим: данные не отправляются, заявка не создаётся.</p>
          </div>
          <form @submit.prevent="submit" class="mt-8 space-y-4">
            <input v-model.trim="form.name" required aria-label="Ваше имя" placeholder="Ваше имя" class="w-full px-5 py-3.5 rounded-xl border border-[#E7DED2] focus:outline-none focus:border-[#7D9B7D]" />
            <input v-model="form.phone" required type="tel" pattern="\+?[0-9]{10,15}" title="Введите от 10 до 15 цифр, можно с плюсом в начале" aria-label="Телефон" placeholder="Телефон, например +79991234567" class="w-full px-5 py-3.5 rounded-xl border border-[#E7DED2] focus:outline-none focus:border-[#7D9B7D]" />
            <input v-model="form.email" aria-label="Email" type="email" placeholder="Email (необязательно)" class="w-full px-5 py-3.5 rounded-xl border border-[#E7DED2] focus:outline-none focus:border-[#7D9B7D]" />
            <label class="consent flex items-start gap-3"><input type="checkbox" required v-model="consent" class="mt-1"><span>Я согласен(на) на <a href="#/consent" target="_blank">обработку персональных данных</a> и ознакомлен(а) с <a href="#/privacy" target="_blank">политикой обработки данных</a>.</span></label><button type="submit" :disabled="loading" class="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#526e52] px-7 py-3.5 text-base font-medium text-white hover:bg-[#3f5b3f] transition-colors disabled:opacity-60">
              <i class="fa-solid fa-paper-plane"></i>
              {{ loading ? 'Отправляем...' : 'Проверить форму' }}
            </button>
            <p v-if="sent" class="text-center text-[#5F7A5F] font-medium">Демонстрация: данные не отправлены, заявка не создана.</p>
          </form>
          <button type="button" class="mt-5 text-[#5F7A5F] underline" @click="restart">Пройти квиз заново</button>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'


const steps = [
  {
    question: 'Что вас беспокоит больше всего?',
    options: [
      { label: 'Тревога, стресс, выгорание', value: 'anxiety' },
      { label: 'Отношения с близкими', value: 'relations' },
      { label: 'Не понимаю, чего хочу от жизни', value: 'purpose' },
      { label: 'Семейные конфликты', value: 'family' },
    ],
  },
  {
    question: 'Какой формат вам ближе?',
    options: [
      { label: 'Индивидуально', value: 'individual' },
      { label: 'С партнёром / семьёй', value: 'family' },
      { label: 'Онлайн', value: 'online' },
      { label: 'Офлайн', value: 'offline' },
    ],
  },
  {
    question: 'Как давно это вас беспокоит?',
    options: [
      { label: 'Совсем недавно', value: 'recent' },
      { label: 'Несколько месяцев', value: 'months' },
      { label: 'Больше года', value: 'year' },
      { label: 'Давно, но не знаю с чего начать', value: 'long' },
    ],
  },
]

const step = ref(0)
const currentStep = computed(() => steps[step.value]!)
const answers = ref<string[]>([])
const done = ref(false)
const loading = ref(false)
const sent = ref(false)
const consent = ref(false)
const form = ref({ name: '', phone: '', email: '' })

const recommended = computed(() => {
  if (answers.value.includes('purpose')) return 'Профориентация'
  if (answers.value.includes('relations') || answers.value.includes('family')) return 'Семейное консультирование'
  return 'Индивидуальная психотерапия'
})

function answer(value: string) {
  answers.value.push(value)
  if (step.value < steps.length - 1) {
    step.value++
  } else {
    done.value = true
  }
}

function submit() { if (consent.value && form.value.name.trim()) sent.value = true }
function restart() { step.value = 0; answers.value = []; done.value = false; sent.value = false; consent.value = false; form.value = { name: '', phone: '', email: '' } }
</script>
