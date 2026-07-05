import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Sidebar } from '../src/components/Sidebar';
import type { SidebarProps } from '../src/components/Sidebar';

type ActiveItem = NonNullable<SidebarProps['activeItem']>;

const ALL_ITEMS: ActiveItem[] = ['Dashboard', 'Payouts', 'Vendors', 'Exceptions', 'Settings'];

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    activeItem: {
      control: 'select',
      options: ALL_ITEMS,
    },
  },
  decorators: [
    (Story) => (
      <div style={{ height: '100vh', display: 'flex' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Static state stories (one per nav item) ───────────────────────

export const DashboardActive: Story = {
  name: 'Active — Dashboard',
  args: { activeItem: 'Dashboard' },
};

export const PayoutsActive: Story = {
  name: 'Active — Payouts',
  args: { activeItem: 'Payouts' },
};

export const VendorsActive: Story = {
  name: 'Active — Vendors',
  args: { activeItem: 'Vendors' },
};

export const ExceptionsActive: Story = {
  name: 'Active — Exceptions',
  args: { activeItem: 'Exceptions' },
};

export const SettingsActive: Story = {
  name: 'Active — Settings',
  args: { activeItem: 'Settings' },
};

// ── Interactive story (clicking items switches the active state) ──

function InteractiveSidebar() {
  const [active, setActive] = useState<ActiveItem>('Dashboard');
  return (
    <Sidebar
      activeItem={active}
      onNavigate={(item) => setActive(item as ActiveItem)}
    />
  );
}

export const Interactive: Story = {
  name: 'Interactive (click to switch)',
  render: () => <InteractiveSidebar />,
};
