'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { motion } from 'framer-motion'
import type { Todo } from '@/types/todo'

interface Props {
  total: number
  completed: number
  todos: Todo[]
}

const COLORS = {
  completed: '#10b981',
  remaining: '#d1fae5',
}

const categoryStats = (todos: Todo[]) => {
  const cats = [
    { key: 'video', label: '動画学習', emoji: '📹' },
    { key: 'textbook', label: '参考書', emoji: '📖' },
    { key: 'exercise', label: '演習問題', emoji: '✏️' },
    { key: 'exam', label: '模擬試験', emoji: '📝' },
  ]
  return cats.map(c => {
    const items = todos.filter(t => t.category === c.key)
    const done = items.filter(t => t.completed).length
    return { ...c, total: items.length, done }
  }).filter(c => c.total > 0)
}

export default function ProgressChart({ total, completed, todos }: Props) {
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0
  const remaining = total - completed

  const pieData = [
    { name: '完了', value: completed || 0 },
    { name: '未完了', value: remaining || (total === 0 ? 1 : 0) },
  ]

  const catStats = categoryStats(todos)

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-5 h-5 rounded-full bg-emerald-500 flex-shrink-0" />
        <h2 className="font-semibold text-emerald-800">進捗状況</h2>
      </div>

      <div className="flex items-center gap-6">
        {/* Donut chart */}
        <div className="relative w-28 h-28 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={36}
                outerRadius={52}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
                strokeWidth={0}
              >
                <Cell fill={COLORS.completed} />
                <Cell fill={COLORS.remaining} />
              </Pie>
              <Tooltip
                formatter={(value, name) => [`${value}件`, name]}
                contentStyle={{
                  background: 'white',
                  border: '1px solid #d1fae5',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <motion.span
              key={rate}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-2xl font-bold text-emerald-700 leading-none"
            >
              {rate}%
            </motion.span>
            <span className="text-xs text-emerald-500 mt-0.5">完了</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 space-y-3">
          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-xs text-emerald-600 mb-1">
              <span>全体の進捗</span>
              <span>{completed} / {total} 件</span>
            </div>
            <div className="h-2 bg-emerald-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-emerald-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${rate}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Category breakdown */}
          {catStats.length > 0 && (
            <div className="space-y-1.5">
              {catStats.map(c => {
                const catRate = c.total > 0 ? Math.round((c.done / c.total) * 100) : 0
                return (
                  <div key={c.key}>
                    <div className="flex justify-between text-xs text-gray-500 mb-0.5">
                      <span>{c.emoji} {c.label}</span>
                      <span>{c.done}/{c.total}</span>
                    </div>
                    <div className="h-1.5 bg-emerald-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-emerald-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${catRate}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {total === 0 && (
            <p className="text-xs text-emerald-400">タスクを追加すると進捗が表示されます</p>
          )}
        </div>
      </div>
    </div>
  )
}
