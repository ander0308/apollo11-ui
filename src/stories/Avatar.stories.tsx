
import { Avatar, AvatarFallback, AvatarImage } from '@/components/Avatar';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },

  tags: ['autodocs'],
  args: { onChange: fn() },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Avatar >
      <AvatarImage src="https://github.com/ander0308.png" />
      <AvatarFallback>AS</AvatarFallback>
    </Avatar >
  )
};
