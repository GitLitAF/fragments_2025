import type { Meta, StoryObj } from '@storybook/react'
import { Chat } from '@/components/chat'
import { Message } from '@/lib/messages'

const meta: Meta<typeof Chat> = {
  title: 'App/Chat',
  component: Chat,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

const emptyMessages: Message[] = []

const sampleMessages: Message[] = [
  {
    role: 'user',
    content: [{ type: 'text', text: 'Create a todo app with React' }],
  },
  {
    role: 'assistant',
    content: [
      { type: 'text', text: "I'll create a simple todo app with React. This will include the ability to add, complete, and delete tasks." },
      { type: 'code', text: 'import React, { useState } from "react"...' },
    ],
    object: {
      title: 'Todo App',
      description: 'A simple todo list application',
      template: 'nextjs-developer',
      code: 'import React...',
      file_path: 'pages/index.tsx',
    },
  },
]

const conversationMessages: Message[] = [
  {
    role: 'user',
    content: [{ type: 'text', text: 'Create a todo app' }],
  },
  {
    role: 'assistant',
    content: [
      { type: 'text', text: "I'll create a todo app for you." },
    ],
    object: {
      title: 'Todo App',
      template: 'nextjs-developer',
    },
  },
  {
    role: 'user',
    content: [{ type: 'text', text: 'Add dark mode support' }],
  },
  {
    role: 'assistant',
    content: [
      { type: 'text', text: "I've added dark mode support using Tailwind CSS." },
    ],
    object: {
      title: 'Todo App',
      template: 'nextjs-developer',
    },
  },
]

export const Empty: Story = {
  args: {
    messages: emptyMessages,
    isLoading: false,
    setCurrentPreview: () => {},
  },
}

export const WithMessages: Story = {
  args: {
    messages: sampleMessages,
    isLoading: false,
    setCurrentPreview: (preview) => console.log('Set preview:', preview),
  },
}

export const Loading: Story = {
  args: {
    messages: [
      {
        role: 'user',
        content: [{ type: 'text', text: 'Create a calculator app' }],
      },
    ],
    isLoading: true,
    setCurrentPreview: () => {},
  },
}

export const Conversation: Story = {
  args: {
    messages: conversationMessages,
    isLoading: false,
    setCurrentPreview: () => {},
  },
}

export const WithImage: Story = {
  args: {
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: 'Recreate this design' },
          { type: 'image', image: 'https://via.placeholder.com/100' },
        ],
      },
      {
        role: 'assistant',
        content: [
          { type: 'text', text: "I'll recreate this design for you." },
        ],
      },
    ],
    isLoading: false,
    setCurrentPreview: () => {},
  },
}
