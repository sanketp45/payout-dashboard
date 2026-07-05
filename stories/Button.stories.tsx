import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../src/components/Button';
import type { ButtonVariant, ButtonSize, ButtonProps } from '../src/components/Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'destructive', 'ghost'] satisfies ButtonVariant[],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'] satisfies ButtonSize[],
    },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Button', variant: 'primary', size: 'md' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Story factory ─────────────────────────────────────────────────
type VisualState = 'default' | 'hover' | 'disabled';

function make(variant: ButtonVariant, size: ButtonSize, state: VisualState): Story {
  const args: ButtonProps = {
    variant,
    size,
    children: 'Button',
    disabled: state === 'disabled',
    ...(state === 'hover' && { 'data-state': 'hover' }),
  };
  return { args };
}

// ── Primary ───────────────────────────────────────────────────────
export const PrimarySmDefault   = make('primary', 'sm', 'default');
export const PrimarySmHover     = make('primary', 'sm', 'hover');
export const PrimarySmDisabled  = make('primary', 'sm', 'disabled');
export const PrimaryMdDefault   = make('primary', 'md', 'default');
export const PrimaryMdHover     = make('primary', 'md', 'hover');
export const PrimaryMdDisabled  = make('primary', 'md', 'disabled');
export const PrimaryLgDefault   = make('primary', 'lg', 'default');
export const PrimaryLgHover     = make('primary', 'lg', 'hover');
export const PrimaryLgDisabled  = make('primary', 'lg', 'disabled');

// ── Secondary ─────────────────────────────────────────────────────
export const SecondarySmDefault  = make('secondary', 'sm', 'default');
export const SecondarySmHover    = make('secondary', 'sm', 'hover');
export const SecondarySmDisabled = make('secondary', 'sm', 'disabled');
export const SecondaryMdDefault  = make('secondary', 'md', 'default');
export const SecondaryMdHover    = make('secondary', 'md', 'hover');
export const SecondaryMdDisabled = make('secondary', 'md', 'disabled');
export const SecondaryLgDefault  = make('secondary', 'lg', 'default');
export const SecondaryLgHover    = make('secondary', 'lg', 'hover');
export const SecondaryLgDisabled = make('secondary', 'lg', 'disabled');

// ── Destructive ───────────────────────────────────────────────────
export const DestructiveSmDefault  = make('destructive', 'sm', 'default');
export const DestructiveSmHover    = make('destructive', 'sm', 'hover');
export const DestructiveSmDisabled = make('destructive', 'sm', 'disabled');
export const DestructiveMdDefault  = make('destructive', 'md', 'default');
export const DestructiveMdHover    = make('destructive', 'md', 'hover');
export const DestructiveMdDisabled = make('destructive', 'md', 'disabled');
export const DestructiveLgDefault  = make('destructive', 'lg', 'default');
export const DestructiveLgHover    = make('destructive', 'lg', 'hover');
export const DestructiveLgDisabled = make('destructive', 'lg', 'disabled');

// ── Ghost ─────────────────────────────────────────────────────────
export const GhostSmDefault  = make('ghost', 'sm', 'default');
export const GhostSmHover    = make('ghost', 'sm', 'hover');
export const GhostSmDisabled = make('ghost', 'sm', 'disabled');
export const GhostMdDefault  = make('ghost', 'md', 'default');
export const GhostMdHover    = make('ghost', 'md', 'hover');
export const GhostMdDisabled = make('ghost', 'md', 'disabled');
export const GhostLgDefault  = make('ghost', 'lg', 'default');
export const GhostLgHover    = make('ghost', 'lg', 'hover');
export const GhostLgDisabled = make('ghost', 'lg', 'disabled');

// ── Full matrix ───────────────────────────────────────────────────
const VARIANTS: ButtonVariant[] = ['primary', 'secondary', 'destructive', 'ghost'];
const SIZES: ButtonSize[]        = ['sm', 'md', 'lg'];
const STATES: VisualState[]      = ['default', 'hover', 'disabled'];

const colLabel = (size: ButtonSize, state: VisualState) =>
  `${size} / ${state}`;

export const Matrix: Story = {
  name: 'Matrix (all variants)',
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `80px repeat(${SIZES.length * STATES.length}, auto)`,
        alignItems: 'center',
        gap: '12px 16px',
        padding: 24,
        background: 'var(--pd-color-surface-subtle)',
        borderRadius: 8,
        width: 'fit-content',
      }}
    >
      {/* Header row */}
      <div />
      {SIZES.map(size =>
        STATES.map(state => (
          <span
            key={`${size}-${state}`}
            style={{
              fontSize: 11,
              color: 'var(--pd-color-text-secondary)',
              fontFamily: 'var(--pd-font-family)',
              whiteSpace: 'nowrap',
            }}
          >
            {colLabel(size, state)}
          </span>
        )),
      )}

      {/* One row per variant */}
      {VARIANTS.map(variant => (
        <>
          <span
            key={`label-${variant}`}
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--pd-color-text-primary)',
              fontFamily: 'var(--pd-font-family)',
              textTransform: 'capitalize',
            }}
          >
            {variant}
          </span>
          {SIZES.map(size =>
            STATES.map(state => (
              <Button
                key={`${variant}-${size}-${state}`}
                variant={variant}
                size={size}
                disabled={state === 'disabled'}
                {...(state === 'hover' ? { 'data-state': 'hover' } : {})}
              >
                Button
              </Button>
            )),
          )}
        </>
      ))}
    </div>
  ),
};
