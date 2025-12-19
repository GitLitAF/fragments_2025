import type { Meta, StoryObj } from '@storybook/react'
import { ChatInput } from '@/components/chat-input'
import { useState } from 'react'

const meta: Meta<typeof ChatInput> = {
  title: 'App/ChatInput',
  component: ChatInput,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

const defaultArgs = {
  retry: () => console.log('Retry'),
  isErrored: false,
  errorMessage: '',
  isLoading: false,
  isRateLimited: false,
  stop: () => console.log('Stop'),
  input: '',
  handleInputChange: () => {},
  handleSubmit: (e: React.FormEvent) => { e.preventDefault(); console.log('Submit') },
  isMultiModal: true,
  files: [],
  handleFileChange: () => {},
  children: null,
}

export const Default: Story = {
  args: defaultArgs,
}

export const WithText: Story = {
  args: {
    ...defaultArgs,
    input: 'Create a todo app with React and Tailwind',
  },
}

export const Loading: Story = {
  args: {
    ...defaultArgs,
    isLoading: true,
    input: 'Create a todo app',
  },
}

export const Error: Story = {
  args: {
    ...defaultArgs,
    isErrored: true,
    errorMessage: 'An error occurred while generating the response.',
  },
}

export const RateLimited: Story = {
  args: {
    ...defaultArgs,
    isErrored: true,
    isRateLimited: true,
    errorMessage: 'Rate limit exceeded. Please try again later.',
  },
}

export const NotMultiModal: Story = {
  args: {
    ...defaultArgs,
    isMultiModal: false,
  },
}

export const WithChildren: Story = {
  render: () => (
    <ChatInput
      {...defaultArgs}
    >
      <div className="flex gap-2">
        <select className="text-sm border rounded px-2 py-1">
          <option>Auto</option>
          <option>Next.js</option>
          <option>Python</option>
        </select>
        <select className="text-sm border rounded px-2 py-1">
          <option>Claude Sonnet 4</option>
          <option>GPT-4</option>
        </select>
      </div>
    </ChatInput>
  ),
}
