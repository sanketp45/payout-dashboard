import type { Meta, StoryObj } from '@storybook/react';
import { Header } from '../src/components/Header';

const meta = {
  title: 'Components/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    userInitials: { control: 'text' },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { userInitials: 'JD' },
};

export const DifferentUser: Story = {
  name: 'Different initials — AF',
  args: { userInitials: 'AF' },
};

export const SingleInitial: Story = {
  name: 'Single initial',
  args: { userInitials: 'S' },
};
