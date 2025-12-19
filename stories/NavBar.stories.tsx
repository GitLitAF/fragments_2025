import type { Meta, StoryObj } from '@storybook/react'
import { NavBar } from '@/components/navbar'
import { Session } from '@supabase/supabase-js'

const meta: Meta<typeof NavBar> = {
  title: 'App/NavBar',
  component: NavBar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

const mockSession: Session = {
  user: {
    id: '123',
    email: 'demo@e2b.dev',
    user_metadata: {
      avatar_url: null,
    },
  },
} as Session

export const LoggedOut: Story = {
  args: {
    session: null,
    showLogin: () => console.log('Show login'),
    signOut: () => console.log('Sign out'),
    onClear: () => console.log('Clear'),
    canClear: false,
    onSocialClick: (target) => console.log('Social click:', target),
    onUndo: () => console.log('Undo'),
    canUndo: false,
  },
}

export const LoggedIn: Story = {
  args: {
    session: mockSession,
    showLogin: () => console.log('Show login'),
    signOut: () => console.log('Sign out'),
    onClear: () => console.log('Clear'),
    canClear: true,
    onSocialClick: (target) => console.log('Social click:', target),
    onUndo: () => console.log('Undo'),
    canUndo: true,
  },
}

export const WithMessages: Story = {
  args: {
    session: mockSession,
    showLogin: () => console.log('Show login'),
    signOut: () => console.log('Sign out'),
    onClear: () => console.log('Clear'),
    canClear: true,
    onSocialClick: (target) => console.log('Social click:', target),
    onUndo: () => console.log('Undo'),
    canUndo: true,
  },
}

export const CantUndo: Story = {
  args: {
    session: mockSession,
    showLogin: () => console.log('Show login'),
    signOut: () => console.log('Sign out'),
    onClear: () => console.log('Clear'),
    canClear: true,
    onSocialClick: (target) => console.log('Social click:', target),
    onUndo: () => console.log('Undo'),
    canUndo: false,
  },
}
