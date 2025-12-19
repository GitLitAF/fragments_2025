import type { Meta, StoryObj } from '@storybook/react'
import { FragmentInterpreter } from '@/components/fragment-interpreter'
import { ExecutionResultInterpreter } from '@/lib/types'

const meta: Meta<typeof FragmentInterpreter> = {
  title: 'App/FragmentInterpreter',
  component: FragmentInterpreter,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const WithOutput: Story = {
  args: {
    result: {
      sbxId: 'sandbox-123',
      template: 'code-interpreter-v1',
      stdout: [
        'Processing data...',
        'Found 150 records',
        'Analysis complete!',
        'Mean: 42.5',
        'Median: 38.0',
        'Std Dev: 12.3',
      ],
      stderr: [],
      cellResults: [],
    } as ExecutionResultInterpreter,
  },
}

export const WithError: Story = {
  args: {
    result: {
      sbxId: 'sandbox-456',
      template: 'code-interpreter-v1',
      stdout: [],
      stderr: ['Warning: deprecated function used'],
      cellResults: [],
      runtimeError: {
        name: 'TypeError',
        value: "unsupported operand type(s) for +: 'int' and 'str'",
        traceback: `Traceback (most recent call last):
  File "script.py", line 15, in <module>
    result = calculate(x, y)
  File "script.py", line 8, in calculate
    return a + b
TypeError: unsupported operand type(s) for +: 'int' and 'str'`,
      },
    } as ExecutionResultInterpreter,
  },
}

export const WithStdErr: Story = {
  args: {
    result: {
      sbxId: 'sandbox-789',
      template: 'code-interpreter-v1',
      stdout: ['Starting process...'],
      stderr: [
        'DeprecationWarning: numpy.matrix is pending deprecation',
        'FutureWarning: pandas.Int64Index is deprecated',
      ],
      cellResults: [],
    } as ExecutionResultInterpreter,
  },
}

export const NoOutput: Story = {
  args: {
    result: {
      sbxId: 'sandbox-012',
      template: 'code-interpreter-v1',
      stdout: [],
      stderr: [],
      cellResults: [],
    } as ExecutionResultInterpreter,
  },
}

export const WithImage: Story = {
  args: {
    result: {
      sbxId: 'sandbox-345',
      template: 'code-interpreter-v1',
      stdout: ['Chart generated successfully'],
      stderr: [],
      cellResults: [
        {
          // This is a tiny 1x1 red pixel PNG in base64
          png: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==',
        },
      ],
    } as ExecutionResultInterpreter,
  },
}
