import type { Preview } from '@storybook/react'
import React from 'react'
import '../app/globals.css'
import { ThemeProvider } from 'next-themes'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#18181b' },
      ],
    },
  },
  decorators: [
    (Story) => (
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <div className="font-sans">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
}

export default preview
