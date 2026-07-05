import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { TableToolbar } from '../src/components/TableToolbar';

const meta = {
  title: 'Components/TableToolbar',
  component: TableToolbar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof TableToolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    searchValue: '',
    onSearchChange: () => {},
    searchPlaceholder: 'Search vendors...',
  },
};

export const Interactive: Story = {
  render: () => {
    const [search, setSearch] = useState('');
    return (
      <div>
        <TableToolbar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search vendors..."
          onFilter={() => alert('Filter')}
          onExport={() => alert('Export')}
        />
        {search && (
          <p style={{ padding: '12px 20px', fontSize: 13, color: '#6b7280' }}>
            Filtering: "{search}"
          </p>
        )}
      </div>
    );
  },
};
