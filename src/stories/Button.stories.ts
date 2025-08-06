import { Button } from '@/components/Button';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },

  tags: ['autodocs'],
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button Default',
    variant: "default"
  },
};

export const Destructive: Story = {
  args: {
    children: 'Button Destructive',
    variant: "destructive"
  },
};

export const Ghost: Story = {
  args: {
    children: 'Button Ghost',
    variant: "ghost"
  },
};
