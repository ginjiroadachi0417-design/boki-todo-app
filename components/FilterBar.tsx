'use client'

import { motion } from 'framer-motion'
import type { Priority, Category } from '@/types/todo'

interface Props {
  categoryFilter: 'all' | Category
  priorityFilter: 'all' | Priority
  showCompleted: boolean
  onCategoryChange: (v: 'all' | Category) => void
  onPriorityChange: (v: 'all' | Priority) => void
  onShowCompletedChange: (v: boolean) => void
  total: number
}

const categories: { value: 'all' | Category; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'video', label: '📹 動画学習' },
  { value: 'textbook', label: '📖 参考書' },
  { value: 'exercise', label: '✏️ 演習問題' },
  { value: 'exam', label: '📝 模擬試験' },
]

const priorities: { value: 'all' | Priority; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'high', label: '🔴 高' },
  { value: 'medium', label: '🟡 中' },
  { value: 'low', label: '🟢 低' },
]

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
        active
          ? 'text-white'
          : 'text-emerald-600 bg-white/70 hover:bg-white border border-emerald-200'
      }`}
    >
      {active && (
        <motion.span
          layoutId="chip-active"
          className="absolute inset-0 bg-emerald-500 rounded-full"
          style={{ zIndex: -1 }}
        />
      )}
      {children}
    </motion.button>
  )
}

export default function FilterBar({
  categoryFilter,
  priorityFilter,
  showCompleted,
  onCategoryChange,
  onPriorityChange,
  onShowCompletedChange,
  total,
}: Props) {
  return (
    <div className="bg-white/70 backdrop-blur rounded-2xl border border-emerald-100 p-4 space-y-3">
      {/* Category filter */}
      <div>
        <p className="text-xs font-semibold text-emerald-700 mb-2 uppercase tracking-wide">カテゴリ</p>
        <div className="flex flex-wrap gap-1.5">
          {categories.map(c => (
            <Chip
              key={c.value}
              active={categoryFilter === c.value}
              onClick={() => onCategoryChange(c.value)}
            >
              {c.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Priority filter */}
      <div>
        <p className="text-xs font-semibold text-emerald-700 mb-2 uppercase tracking-wide">優先度</p>
        <div className="flex flex-wrap gap-1.5">
          {priorities.map(p => (
            <Chip
              key={p.value}
              active={priorityFilter === p.value}
              onClick={() => onPriorityChange(p.value)}
            >
              {p.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Completed toggle + count */}
      <div className="flex items-center justify-between pt-1 border-t border-emerald-100">
        <label className="flex items-center gap-2 cursor-pointer">
          <div
            onClick={() => onShowCompletedChange(!showCompleted)}
            className={`relative w-9 h-5 rounded-full transition-colors ${
              showCompleted ? 'bg-emerald-500' : 'bg-gray-200'
            }`}
          >
            <motion.div
              animate={{ x: showCompleted ? 16 : 2 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow"
            />
          </div>
          <span className="text-xs text-emerald-700 font-medium">完了済みを表示</span>
        </label>
        <span className="text-xs text-emerald-500 font-medium">{total}件</span>
      </div>
    </div>
  )
}
