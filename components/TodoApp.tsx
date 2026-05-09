'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import type { Todo, Priority, Category } from '@/types/todo'
import AddTodoForm from './AddTodoForm'
import TodoItem from './TodoItem'
import FilterBar from './FilterBar'
import ProgressChart from './ProgressChart'

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [categoryFilter, setCategoryFilter] = useState<'all' | Category>('all')
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all')
  const [showCompleted, setShowCompleted] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('boki-todos')
    if (saved) {
      try {
        setTodos(JSON.parse(saved))
      } catch {
        setTodos([])
      }
    }
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('boki-todos', JSON.stringify(todos))
    }
  }, [todos, mounted])

  const addTodo = (data: Omit<Todo, 'id' | 'completed' | 'createdAt'>) => {
    const newTodo: Todo = {
      ...data,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTodos(prev => [newTodo, ...prev])
  }

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const filteredTodos = todos.filter(todo => {
    if (categoryFilter !== 'all' && todo.category !== categoryFilter) return false
    if (priorityFilter !== 'all' && todo.priority !== priorityFilter) return false
    if (!showCompleted && todo.completed) return false
    return true
  })

  const priorityOrder = { high: 0, medium: 1, low: 2 }
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1
    return priorityOrder[a.priority] - priorityOrder[b.priority]
  })

  const total = todos.length
  const completed = todos.filter(t => t.completed).length

  if (!mounted) return null

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur px-6 py-3 rounded-2xl shadow-lg border border-emerald-100 mb-4">
          <BookOpen className="w-6 h-6 text-emerald-600" />
          <h1 className="text-2xl font-bold text-emerald-800 tracking-tight">
            簿記三級 ToDo
          </h1>
        </div>
        <p className="text-emerald-600/70 text-sm font-medium">
          学習タスクを管理して、合格を目指そう！
        </p>
      </motion.div>

      {/* Progress Chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/80 backdrop-blur rounded-2xl shadow-lg border border-emerald-100 p-5 mb-5"
      >
        <ProgressChart total={total} completed={completed} todos={todos} />
      </motion.div>

      {/* Add Todo Form */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white/80 backdrop-blur rounded-2xl shadow-lg border border-emerald-100 p-5 mb-5"
      >
        <AddTodoForm onAdd={addTodo} />
      </motion.div>

      {/* Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-4"
      >
        <FilterBar
          categoryFilter={categoryFilter}
          priorityFilter={priorityFilter}
          showCompleted={showCompleted}
          onCategoryChange={setCategoryFilter}
          onPriorityChange={setPriorityFilter}
          onShowCompletedChange={setShowCompleted}
          total={filteredTodos.length}
        />
      </motion.div>

      {/* Todo List */}
      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {sortedTodos.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 text-emerald-400"
            >
              <div className="text-5xl mb-3">📚</div>
              <p className="font-medium text-emerald-600">
                {todos.length === 0
                  ? 'タスクを追加してはじめよう！'
                  : 'フィルター条件に一致するタスクがありません'}
              </p>
            </motion.div>
          ) : (
            sortedTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
