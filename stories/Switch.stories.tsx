import type { Meta, StoryObj } from '@storybook/react'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Switch> = {
  title: 'UI/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {},
}

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  ),
}

export const MorphToggle: Story = {
  render: () => (
    <div className="flex items-center justify-between w-[300px] p-3 border rounded-lg">
      <div className="space-y-0.5">
        <Label htmlFor="morph">Use Morph Apply</Label>
        <p className="text-xs text-muted-foreground">
          Enable efficient code editing
        </p>
      </div>
      <Switch id="morph" defaultChecked />
    </div>
  ),
}
