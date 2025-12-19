import type { Meta, StoryObj } from '@storybook/react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Name of your project" />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  ),
}

export const Simple: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Check your inbox to see the latest updates.
        </p>
      </CardContent>
    </Card>
  ),
}

export const FragmentCard: Story = {
  render: () => (
    <Card className="w-[300px] cursor-pointer hover:bg-accent/50 transition-colors">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <div className="rounded-lg w-10 h-10 bg-[#FF8800]/10 flex items-center justify-center">
            <span className="text-[#FF8800]">⬡</span>
          </div>
          <div>
            <CardTitle className="text-sm">Todo App</CardTitle>
            <CardDescription className="text-xs">Click to see fragment</CardDescription>
          </div>
        </div>
      </CardHeader>
    </Card>
  ),
}
