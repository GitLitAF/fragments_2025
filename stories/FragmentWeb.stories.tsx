import type { Meta, StoryObj } from '@storybook/react'
import { FragmentWeb } from '@/components/fragment-web'
import { ExecutionResultWeb } from '@/lib/types'

const meta: Meta<typeof FragmentWeb> = {
  title: 'App/FragmentWeb',
  component: FragmentWeb,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const NextJS: Story = {
  args: {
    result: {
      sbxId: 'sandbox-nextjs-123',
      template: 'nextjs-developer',
      url: 'https://sandbox-nextjs-123-3000.e2b.app',
    } as ExecutionResultWeb,
  },
}

export const Vue: Story = {
  args: {
    result: {
      sbxId: 'sandbox-vue-456',
      template: 'vue-developer',
      url: 'https://sandbox-vue-456-3000.e2b.app',
    } as ExecutionResultWeb,
  },
}

export const Streamlit: Story = {
  args: {
    result: {
      sbxId: 'sandbox-streamlit-789',
      template: 'streamlit-developer',
      url: 'https://sandbox-streamlit-789-8501.e2b.app',
    } as ExecutionResultWeb,
  },
}

export const Gradio: Story = {
  args: {
    result: {
      sbxId: 'sandbox-gradio-012',
      template: 'gradio-developer',
      url: 'https://sandbox-gradio-012-7860.e2b.app',
    } as ExecutionResultWeb,
  },
}
