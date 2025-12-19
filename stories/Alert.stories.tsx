import type { Meta, StoryObj } from '@storybook/react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, CheckCircle2, Info as InfoIcon, Terminal } from 'lucide-react'

const meta: Meta<typeof Alert> = {
  title: 'UI/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Alert className="w-[400px]">
      <Terminal className="h-4 w-4" />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your app using the cli.
      </AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="w-[400px]">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Please log in again.
      </AlertDescription>
    </Alert>
  ),
}

export const Success: Story = {
  render: () => (
    <Alert className="w-[400px] border-green-500/50 text-green-600 dark:text-green-400">
      <CheckCircle2 className="h-4 w-4" />
      <AlertTitle>Success</AlertTitle>
      <AlertDescription>
        Your changes have been saved successfully.
      </AlertDescription>
    </Alert>
  ),
}

export const Information: Story = {
  render: () => (
    <Alert className="w-[400px] border-blue-500/50 text-blue-600 dark:text-blue-400">
      <InfoIcon className="h-4 w-4" />
      <AlertTitle>Information</AlertTitle>
      <AlertDescription>
        This feature is currently in beta.
      </AlertDescription>
    </Alert>
  ),
}

export const RateLimitError: Story = {
  render: () => (
    <div className="w-[400px] flex items-center p-1.5 text-sm font-medium rounded-xl bg-orange-400/10 text-orange-400">
      <span className="flex-1 px-1.5">Rate limit exceeded. Please try again later.</span>
      <button className="px-2 py-1 rounded-sm bg-orange-400/20">
        Try again
      </button>
    </div>
  ),
}
