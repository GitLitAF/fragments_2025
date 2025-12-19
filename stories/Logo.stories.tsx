import type { Meta, StoryObj } from '@storybook/react'
import Logo from '@/components/logo'

const meta: Meta<typeof Logo> = {
  title: 'App/Logo',
  component: Logo,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    style: {
      control: 'select',
      options: ['e2b', 'fragments'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const E2B: Story = {
  args: {
    style: 'e2b',
    width: 48,
    height: 48,
  },
}

export const Fragments: Story = {
  args: {
    style: 'fragments',
    width: 48,
    height: 48,
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Logo style="e2b" width={16} height={16} />
      <Logo style="e2b" width={24} height={24} />
      <Logo style="e2b" width={32} height={32} />
      <Logo style="e2b" width={48} height={48} />
      <Logo style="e2b" width={64} height={64} />
    </div>
  ),
}

export const BothStyles: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-2">
        <Logo style="e2b" width={48} height={48} />
        <span className="text-sm text-muted-foreground">E2B</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Logo style="fragments" width={48} height={48} />
        <span className="text-sm text-muted-foreground">Fragments</span>
      </div>
    </div>
  ),
}

export const WithBrandColor: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Logo style="e2b" width={48} height={48} className="text-[#ff8800]" />
      <Logo style="fragments" width={48} height={48} className="text-[#ff8800]" />
    </div>
  ),
}
