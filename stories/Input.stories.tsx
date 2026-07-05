import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import { Input } from '../src/components/Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: '360px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

// Controlled wrapper — lets Storybook stories behave as live inputs
function Controlled(args: ComponentProps<typeof Input>) {
  const [value, setValue] = useState(args.value);
  return <Input {...args} value={value} onChange={setValue} />;
}

// ── Default ───────────────────────────────────────────────

export const Default: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    label: 'Full Name',
    placeholder: 'Enter your full name',
    value: '',
    onChange: () => {},
  },
};

// ── Focused ───────────────────────────────────────────────

export const Focused: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    value: '',
    onChange: () => {},
    autoFocus: true,
  },
};

// ── Error ─────────────────────────────────────────────────

export const Error: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    value: 'not-an-email',
    onChange: () => {},
    error: 'Please enter a valid email address',
  },
};

// ── Disabled ──────────────────────────────────────────────

export const Disabled: Story = {
  args: {
    label: 'Full Name',
    placeholder: 'Placeholder text',
    value: '',
    onChange: () => {},
    disabled: true,
  },
};
