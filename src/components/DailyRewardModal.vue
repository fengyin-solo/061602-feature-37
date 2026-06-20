<script setup lang="ts">
import type { DailyGoal } from '@/types/game'

defineProps<{
  goal: DailyGoal
  visible: boolean
}>()

const emit = defineEmits<{
  claim: []
  close: []
}>()

const handleClaim = () => {
  emit('claim')
}

const handleClose = () => {
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="visible"
        class="fixed inset-0 z-50 flex items-center justify-center p-6"
        @click.self="handleClose"
      >
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" />

        <div class="relative z-10 w-full max-w-sm">
          <div class="absolute inset-0 -inset-4 bg-gradient-to-r from-amber-400/20 via-yellow-400/30 to-amber-400/20 rounded-full blur-3xl animate-pulse" />

          <div class="relative bg-gradient-to-br from-amber-900/90 via-orange-900/90 to-amber-900/90 rounded-3xl p-6 border-2 border-amber-400/40 card-shadow-lg animate-pop-in">
            <div class="absolute top-0 left-1/4 w-20 h-20 bg-amber-400/20 rounded-full blur-2xl" />
            <div class="absolute bottom-0 right-1/4 w-16 h-16 bg-yellow-400/20 rounded-full blur-2xl" />

            <div class="relative text-center">
              <div class="text-6xl mb-3 animate-bounce-slow">🎉</div>

              <h2 class="font-display text-2xl text-amber-300 mb-1 text-stroke-sm">目标达成！</h2>
              <p class="text-white/60 text-sm mb-4">恭喜你完成了今日挑战</p>

              <div class="bg-black/30 rounded-2xl p-4 mb-5 border border-amber-400/20">
                <div class="flex items-center gap-3 mb-3">
                  <div class="text-4xl">{{ goal.icon }}</div>
                  <div class="text-left">
                    <div class="font-bold text-white">{{ goal.title }}</div>
                    <div class="text-xs text-white/60">{{ goal.description }}</div>
                  </div>
                </div>

                <div class="flex items-center justify-center gap-2 pt-3 border-t border-white/10">
                  <span class="text-2xl">{{ goal.reward.icon }}</span>
                  <span class="text-amber-300 font-bold text-lg">{{ goal.reward.label }}</span>
                </div>
              </div>

              <button
                class="w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-lg rounded-2xl
                       hover:from-amber-400 hover:to-orange-400 transition-all btn-3d active:scale-95"
                @click="handleClaim"
              >
                ✨ 领取奖励
              </button>

              <button
                class="mt-3 text-white/40 text-sm hover:text-white/60 transition-colors"
                @click="handleClose"
              >
                稍后领取
              </button>
            </div>

            <div class="absolute -top-2 -left-2 text-2xl animate-sparkle">✨</div>
            <div class="absolute -top-1 -right-3 text-xl animate-sparkle" style="animation-delay: 0.3s">⭐</div>
            <div class="absolute -bottom-1 -left-3 text-xl animate-sparkle" style="animation-delay: 0.6s">🌟</div>
            <div class="absolute -bottom-2 -right-2 text-2xl animate-sparkle" style="animation-delay: 0.9s">✨</div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .animate-pop-in,
.modal-leave-to .animate-pop-in {
  transform: scale(0.9);
  opacity: 0;
}
</style>
