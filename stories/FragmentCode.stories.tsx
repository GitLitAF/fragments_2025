import type { Meta, StoryObj } from '@storybook/react'
import { FragmentCode } from '@/components/fragment-code'

const meta: Meta<typeof FragmentCode> = {
  title: 'App/FragmentCode',
  component: FragmentCode,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

const reactCode = `import React, { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Count: {count}</h1>
      <button
        onClick={() => setCount(c => c + 1)}
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Increment
      </button>
    </div>
  )
}`

const pythonCode = `import pandas as pd
import matplotlib.pyplot as plt

# Load data
df = pd.read_csv('data.csv')

# Create visualization
plt.figure(figsize=(10, 6))
plt.plot(df['date'], df['value'])
plt.title('Time Series Data')
plt.xlabel('Date')
plt.ylabel('Value')
plt.savefig('output.png')
print("Chart saved!")`

const vueCode = `<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold">{{ title }}</h1>
    <p class="mt-2">{{ message }}</p>
    <button @click="count++" class="mt-4 px-4 py-2 bg-green-500 text-white rounded">
      Count: {{ count }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const title = ref('Hello Vue!')
const message = ref('Welcome to your Vue app')
const count = ref(0)
</script>`

export const React: Story = {
  args: {
    files: [
      {
        name: 'pages/index.tsx',
        content: reactCode,
      },
    ],
  },
}

export const Python: Story = {
  args: {
    files: [
      {
        name: 'script.py',
        content: pythonCode,
      },
    ],
  },
}

export const Vue: Story = {
  args: {
    files: [
      {
        name: 'app/app.vue',
        content: vueCode,
      },
    ],
  },
}

export const LongCode: Story = {
  args: {
    files: [
      {
        name: 'pages/index.tsx',
        content: `import React, { useState, useEffect } from 'react'

interface Todo {
  id: number
  text: string
  completed: boolean
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  useEffect(() => {
    const saved = localStorage.getItem('todos')
    if (saved) {
      setTodos(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }])
      setInput('')
    }
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-6">Todo App</h1>

        <div className="flex gap-2 mb-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            className="flex-1 border rounded px-3 py-2"
            placeholder="What needs to be done?"
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
          >
            Add
          </button>
        </div>

        <div className="flex gap-2 mb-4">
          {(['all', 'active', 'completed'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={\`px-3 py-1 rounded \${filter === f ? 'bg-blue-500 text-white' : 'bg-gray-200'}\`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <ul className="space-y-2">
          {filteredTodos.map(todo => (
            <li
              key={todo.id}
              className="flex items-center gap-2 p-2 bg-gray-50 rounded"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <span className={\`flex-1 \${todo.completed ? 'line-through text-gray-400' : ''}\`}>
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        <p className="text-center text-gray-500 mt-4">
          {todos.filter(t => !t.completed).length} items left
        </p>
      </div>
    </div>
  )
}`,
      },
    ],
  },
}
