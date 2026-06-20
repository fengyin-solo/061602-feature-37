<script setup lang="ts">
import { computed } from 'vue'
import type { WeeklyGoalsState } from '@/types/game'
import { WEEK_DAY_NAMES } from '@/utils/constants'

const props = defineProps<{
  weeklyGoals: WeeklyGoalsState
  currentDay: number
}>()

const emit = defineEmits<{
  claim: [goalId: string]
}>()

const todayGoal = computed(() => {
  return props.weeklyGoals.goals.find(g => g.day === props.currentDay)
})

const todayProgress = computed(() => {
  if (!todayGoal.value) return null
  return props.weeklyGoals.progress[todayGoal.value.id]
})

const completedDaysCount = computed(() => props.weeklyGoals.completedDays.length)

const progressPercent = computed(() => {
  if (!todayGoal.value || !todayProgress.value) return 0
  return Math.min((todayProgress.value.current / todayGoal.value.target) * 100, 100)
})

const isGoalCompleted = computed(() => {
  return todayProgress.value?.completed ?? false
})

const isGoalClaimed = computed(() => {
  return todayProgress.value?.claimed ?? false
})

const getDayStatus = (day: number) => {
  const goal = props.weeklyGoals.goals.find(g => g.day === day)
  if (!goal) return 'locked'
  const progress = props.weeklyGoals.progress[goal.id]
  if (progress?.claimed) return 'claimed'
  if (progress?.completed) return 'completed'
  if (day === props.currentDay) return 'current'
  if (day < props.currentDay) return 'missed'
  return 'upcoming'
}

const handleClaim = () => {
  if (todayGoal.value && isGoalCompleted.value && !isGoalClaimed.value) {
    emit('claim', todayGoal.value.id)
  }
}
</script>

<template>
  <div class="w-full glass rounded-2xl p-4 border border-white/10">
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🎯</span>
        <span class="font-display text-lg text-amber-300">周目标</span>
      </div>
      <div class="flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-xl">
        <span class="text-amber-400 font-bold">{{ completedDaysCount }}</span>
        <span class="text-white/60 text-sm">/ 7 天</span>
      </div>
    </div>

    <div class="grid grid-cols-7 gap-1.5 mb-4">
      <div
        v-for="(dayName, idx) in WEEK_DAY_NAMES"
        :key="idx"
        class="flex flex-col items-center gap-1"
      >
        <div
          class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all"
          :class="{
            'bg-amber-500 text-white ring-2 ring-amber-300 ring-offset-1 ring-offset-transparent': getDayStatus(idx + 1) === 'current',
            'bg-green-500/80 text-white': getDayStatus(idx + 1) === 'completed' || getDayStatus(idx + 1) === 'claimed',
            'bg-gray-500/30 text-white/40': getDayStatus(idx + 1) === 'missed',
            'bg-white/10 text-white/30': getDayStatus(idx + 1) === 'upcoming' || getDayStatus(idx + 1) === 'locked',
          }"
        >
          <span v-if="getDayStatus(idx + 1) === 'claimed'">✓</span>
          <span v-else-if="getDayStatus(idx + 1) === 'completed'">★</span>
          <span v-else>{{ idx + 1 }}</span>
        </div>
        <span class="text-[10px] text-white/50">{{ dayName }}</span>
      </div>
    </div>

    <div v-if="todayGoal" class="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl p-3 border border-amber-400/20">
      <div class="flex items-start gap-3">
        <div class="text-3xl">{{ todayGoal.icon }}</div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="font-medium text-white truncate">{{ todayGoal.title }}</span>
            <span
              v-if="isGoalCompleted"
              class="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
              :class="isGoalClaimed ? 'bg-green-500/30 text-green-300' : 'bg-amber-500/30 text-amber-300 animate-pulse'"
            >
              {{ isGoalClaimed ? '已领取' : '可领取' }}
            </span>
          </div>
          <p class="text-xs text-white/60 mb-2">{{ todayGoal.description }}</p>

          <div class="flex items-center gap-2 mb-2">
            <div class="flex-1 h-2 bg-black/30 rounded-full overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500"
                :class="isGoalCompleted ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-amber-400 to-orange-500'"
                :style="{ width: `${progressPercent}%` }"
              />
            </div>
            <span class="text-xs text-white/70 font-medium min-w-[40px] text-right">
              {{ todayProgress?.current ?? 0 }}/{{ todayGoal.target }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-1.5">
              <span class="text-lg">{{ todayGoal.reward.icon }}</span>
              <span class="text-xs text-amber-300 font-medium">{{ todayGoal.reward.label }}</span>
            </div>
            <button
              v-if="isGoalCompleted && !isGoalClaimed"
              class="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold rounded-lg
                     hover:from-amber-400 hover:to-orange-400 transition-all btn-3d-sm"
              @click="handleClaim"
            >
              领取奖励
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="bg-white/5 rounded-xl p-4 text-center">
      <div class="text-4xl mb-2 opacity-50">🏁</div>
      <p class="text-white/50 text-sm">本周目标已全部完成！</p>
    </div>

    <div v-if="weeklyGoals.totalRewards.badges.length > 0" class="mt-3 pt-3 border-t border-white/10">
      <div class="text-xs text-white/50 mb-2">获得徽章</div>
      <div class="flex flex-wrap gap-1.5">
        <span
          v-for="(badge, idx) in weeklyGoals.totalRewards.badges"
          :key="idx"
          class="px-2 py-1 bg-amber-500/20 text-amber-300 text-xs rounded-lg border border-amber-400/30"
        >
          🏅 {{ badge }}
        </span>
      </div>
    </div>
  </div>
</template>
