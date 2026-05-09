'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, ChevronDown, ChevronUp } from 'lucide-react'
import type { Todo, Priority, Category } from '@/types/todo'

interface Props {
  onAdd: (data: Omit<Todo, 'id' | 'completed' | 'createdAt'>) => void
}

const priorityOptions: { value: Priority; label: string; color: string }[] = [
  { value: 'high', label: '高', color: 'text-red-500 bg-red-50 border-red-200' },
  { value: 'medium', label: '中', color: 'text-amber-500 bg-amber-50 border-amber-200' },
  { value: 'low', label: '低', color: 'text-emerald-500 bg-emerald-50 border-emerald-200' },
]

const categoryOptions: { value: Category; label: string; emoji: string }[] = [
  { value: 'video', label: '動画学習', emoji: '📹' },
  { value: 'textbook', label: '参考書', emoji: '📖' },
  { value: 'exercise', label: '演習問題', emoji: '✏️' },
  { value: 'exam', label: '模擬試験', emoji: '📝' },
]

export default function AddTodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [category, setCategory] = useState<Category>('video')
  const [deadline, setDeadline] = useState('')
  const [expanded, setExpanded] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd({
      title: trimmed,
      priority,
      category,
      deadline: deadline || null,
    })
    setTitle('')
    setDeadline('')
    setPriority('medium')
    setCategory('work')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 rounded-full bg-emerald-500 flex-shrink-0" />
        <h2 className="font-semibold text-emerald-800">タスクを追加</h2>
      </div>

      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="新しいタスクを入力..."
          className="flex-1 px-4 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50/50 text-gray-800 placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition text-sm"
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl flex items-center gap-1.5 font-medium text-sm shadow-sm shadow-emerald-200 transition-colors"
        >
          <Plus className="w-4 h-4" />
          追加
        </motion.button>
      </div>

      <button
        type="button"
        onClick={() => setExpanded(v => !v)}
        className="flex items-center gap-1 text-xs text-emerald-500 hover:text-emerald-700 transition-colors mb-1"
      >
        {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        {expanded ? '詳細を閉じる' : '優先度・カテゴリ・締切を設定'}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Priority */}
              <div>
                <label className="text-xs font-medium text-emerald-700 mb-1.5 block">優先度</label>
                <div className="flex gap-1.5">
                  {priorityOptions.map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setPriority(opt.value)}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition ${
                        priority === opt.value
                          ? opt.color + ' shadow-sm'
                          : 'text-gray-400 bg-gray-50 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="text-xs font-medium text-emerald-700 mb-1.5 block">カテゴリ</label>
                <div className="flex gap-1.5">
                  {categoryOptions.map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setCategory(opt.value)}
                      className={`flex-1 py-1.5 text-xs font-medium rounded-lg border transition ${
                        category === opt.value
                          ? 'text-emerald-700 bg-emerald-100 border-emerald-300 shadow-sm'
                          : 'text-gray-400 bg-gray-50 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {opt.emoji} {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Deadline */}
              <div>
                <label className="text-xs font-medium text-emerald-700 mb-1.5 block">締切日</label>
                <input
                  type="date"
                  value={deadline}
                  onChange={e => setDeadline(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50/50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}
