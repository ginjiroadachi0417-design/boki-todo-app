'use client'

import { motion } from 'framer-motion'
import { Trash2, Calendar, AlertCircle } from 'lucide-react'
import { format, isPast, isToday, parseISO } from 'date-fns'
import { ja } from 'date-fns/locale'
import type { Todo } from '@/types/todo'

interface Props {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const priorityConfig = {
  high: { label: '高', dot: 'bg-red-400', badge: 'text-red-600 bg-red-50 border-red-200' },
  medium: { label: '中', dot: 'bg-amber-400', badge: 'text-amber-600 bg-amber-50 border-amber-200' },
  low: { label: '低', dot: 'bg-emerald-400', badge: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
}

const categoryConfig = {
  video: { label: '動画学習', emoji: '📹' },
  textbook: { label: '参考書', emoji: '📖' },
  exercise: { label: '演習問題', emoji: '✏️' },
  exam: { label: '模擬試験', emoji: '📝' },
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  const priority = priorityConfig[todo.priority]
  const category = categoryConfig[todo.category]

  const deadlineDate = todo.deadline ? parseISO(todo.deadline) : null
  const isOverdue = deadlineDate && !todo.completed && isPast(deadlineDate) && !isToday(deadlineDate)
  const isDueToday = deadlineDate && isToday(deadlineDate) && !todo.completed

  const deadlineLabel = deadlineDate
    ? format(deadlineDate, 'M月d日(EEE)', { locale: ja })
    : null

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={`bg-white/80 backdrop-blur rounded-xl border shadow-sm transition-all ${
        todo.completed
          ? 'border-gray-100 opacity-60'
          : isOverdue
          ? 'border-red-200 shadow-red-50'
          : 'border-emerald-100 hover:shadow-md hover:border-emerald-200'
      }`}
    >
      <div className="p-4 flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(todo.id)}
          className="mt-0.5 flex-shrink-0 focus:outline-none group"
          aria-label={todo.completed ? '未完了に戻す' : '完了にする'}
        >
          <motion.div
            whileTap={{ scale: 0.85 }}
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
              todo.completed
                ? 'bg-emerald-500 border-emerald-500'
                : 'border-emerald-300 group-hover:border-emerald-500'
            }`}
          >
            {todo.completed && (
              <motion.svg
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-3 h-3 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </motion.svg>
            )}
          </motion.div>
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p
              className={`text-sm font-medium leading-snug break-words ${
                todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
              }`}
            >
              {todo.title}
            </p>

            {/* Delete button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onDelete(todo.id)}
              className="flex-shrink-0 p-1 text-gray-300 hover:text-red-400 transition-colors rounded-lg hover:bg-red-50"
              aria-label="削除"
            >
              <Trash2 className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            {/* Priority badge */}
            <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border font-medium ${priority.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${priority.dot}`} />
              {priority.label}
            </span>

            {/* Category badge */}
            <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border border-gray-200 bg-gray-50 text-gray-500 font-medium">
              {category.emoji} {category.label}
            </span>

            {/* Deadline badge */}
            {deadlineLabel && (
              <span
                className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border font-medium ${
                  isOverdue
                    ? 'text-red-600 bg-red-50 border-red-200'
                    : isDueToday
                    ? 'text-amber-600 bg-amber-50 border-amber-200'
                    : 'text-blue-500 bg-blue-50 border-blue-200'
                }`}
              >
                {isOverdue && <AlertCircle className="w-3 h-3" />}
                {!isOverdue && <Calendar className="w-3 h-3" />}
                {isOverdue ? '期限切れ ' : isDueToday ? '今日 ' : ''}
                {deadlineLabel}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
