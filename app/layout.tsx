import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '簿記三級 ToDoアプリ',
  description: '簿記三級の学習タスク管理アプリ',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
