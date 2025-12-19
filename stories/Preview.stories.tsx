import type { Meta, StoryObj } from '@storybook/react'
import { Preview } from '@/components/preview'
import { FragmentSchema } from '@/lib/schema'
import { ExecutionResultWeb, ExecutionResultInterpreter } from '@/lib/types'

const meta: Meta<typeof Preview> = {
  title: 'App/Preview',
  component: Preview,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

const sampleFragment: Partial<FragmentSchema> = {
  title: 'Todo App',
  description: 'A simple todo list application',
  template: 'nextjs-developer',
  file_path: 'pages/index.tsx',
  code: `import React, { useState } from 'react'

export default function TodoApp() {
  const [todos, setTodos] = useState<string[]>([])
  const [input, setInput] = useState('')

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, input])
      setInput('')
    }
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Todo App</h1>
      <div className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded px-2 py-1"
          placeholder="Add a todo..."
        />
        <button onClick={addTodo} className="bg-blue-500 text-white px-4 rounded">
          Add
        </button>
      </div>
      <ul className="space-y-2">
        {todos.map((todo, i) => (
          <li key={i} className="p-2 bg-gray-100 rounded">{todo}</li>
        ))}
      </ul>
    </div>
  )
}`,
}

const webResult: ExecutionResultWeb = {
  sbxId: 'sandbox-123',
  template: 'nextjs-developer',
  url: 'https://example-sandbox.e2b.app',
}

const interpreterResult: ExecutionResultInterpreter = {
  sbxId: 'sandbox-456',
  template: 'code-interpreter-v1',
  stdout: ['Hello, World!', 'Calculation complete.'],
  stderr: [],
  cellResults: [],
}

export const NoFragment: Story = {
  args: {
    teamID: undefined,
    accessToken: undefined,
    selectedTab: 'code',
    onSelectedTabChange: () => {},
    isChatLoading: false,
    isPreviewLoading: false,
    fragment: undefined,
    result: undefined,
    onClose: () => console.log('Close'),
  },
}

export const CodeTab: Story = {
  args: {
    teamID: 'team-123',
    accessToken: 'token-abc',
    selectedTab: 'code',
    onSelectedTabChange: () => {},
    isChatLoading: false,
    isPreviewLoading: false,
    fragment: sampleFragment,
    result: webResult,
    onClose: () => console.log('Close'),
  },
}

export const PreviewTab: Story = {
  args: {
    teamID: 'team-123',
    accessToken: 'token-abc',
    selectedTab: 'fragment',
    onSelectedTabChange: () => {},
    isChatLoading: false,
    isPreviewLoading: false,
    fragment: sampleFragment,
    result: webResult,
    onClose: () => console.log('Close'),
  },
}

export const ChatLoading: Story = {
  args: {
    teamID: 'team-123',
    accessToken: 'token-abc',
    selectedTab: 'code',
    onSelectedTabChange: () => {},
    isChatLoading: true,
    isPreviewLoading: false,
    fragment: sampleFragment,
    result: undefined,
    onClose: () => console.log('Close'),
  },
}

export const PreviewLoading: Story = {
  args: {
    teamID: 'team-123',
    accessToken: 'token-abc',
    selectedTab: 'fragment',
    onSelectedTabChange: () => {},
    isChatLoading: false,
    isPreviewLoading: true,
    fragment: sampleFragment,
    result: undefined,
    onClose: () => console.log('Close'),
  },
}

export const PythonResult: Story = {
  args: {
    teamID: 'team-123',
    accessToken: 'token-abc',
    selectedTab: 'fragment',
    onSelectedTabChange: () => {},
    isChatLoading: false,
    isPreviewLoading: false,
    fragment: {
      ...sampleFragment,
      template: 'code-interpreter-v1',
      file_path: 'script.py',
      code: 'print("Hello, World!")',
    },
    result: interpreterResult,
    onClose: () => console.log('Close'),
  },
}
