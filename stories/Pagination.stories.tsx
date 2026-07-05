import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Pagination } from '../src/components/Pagination';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstPage: Story = {
  args: { currentPage: 1, totalPages: 12, totalItems: 48, itemsPerPage: 5, onPageChange: () => {} },
};

export const MiddlePage: Story = {
  args: { currentPage: 6, totalPages: 12, totalItems: 48, itemsPerPage: 5, onPageChange: () => {} },
};

export const LastPage: Story = {
  args: { currentPage: 12, totalPages: 12, totalItems: 48, itemsPerPage: 5, onPageChange: () => {} },
};

export const FewPages: Story = {
  args: { currentPage: 1, totalPages: 3, totalItems: 12, itemsPerPage: 5, onPageChange: () => {} },
};

export const Interactive: Story = {
  render: () => {
    const [page, setPage] = useState(1);
    return (
      <div style={{ border: '1px solid var(--pd-color-border-default)', borderRadius: 8, overflow: 'hidden' }}>
        <Pagination
          currentPage={page}
          totalPages={12}
          totalItems={48}
          itemsPerPage={5}
          onPageChange={setPage}
        />
      </div>
    );
  },
};
