import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { SearchBar } from '../src/components/SearchBar';

const meta = {
  title: 'Components/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
  args: {
    placeholder: 'Search...',
    value: '',
    onChange: () => {},
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const WithValue: Story = {
  args: { value: 'Sharma Traders' },
};

export const VendorPlaceholder: Story = {
  args: { placeholder: 'Search vendors...' },
};

export const Interactive: Story = {
  render: () => {
    const [value, setValue] = useState('');
    return (
      <div style={{ width: 400 }}>
        <SearchBar value={value} onChange={setValue} placeholder="Search vendors..." />
        {value && <p style={{ marginTop: 8, fontSize: 12 }}>Query: {value}</p>}
      </div>
    );
  },
};
