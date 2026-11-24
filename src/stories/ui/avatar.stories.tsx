import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "@/components/ui/avatar";
import { User } from "lucide-react";

const meta: Meta<typeof Avatar> = {
  title: "UI/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Circular image with an automatic fallback — renders \`fallback\` (initials, an icon, anything) when \`src\` is missing or fails to load, instead of a broken image icon.

**Props**

| Prop | Type | Default | Description |
|---|---|---|---|
| \`src\` | \`string\` | — | Image URL |
| \`alt\` | \`string\` | \`""\` | Image alt text |
| \`fallback\` | \`ReactNode\` | — | Rendered instead of the image when \`src\` is missing or fails to load |
| \`size\` | \`"sm" \\| "default" \\| "lg" \\| "xl"\` | \`"default"\` | Avatar diameter |
        `.trim(),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="flex items-center justify-center p-8">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithImage: Story = {
  name: "With Image",
  parameters: {
    docs: {
      source: {
        language: "tsx",
        code: `<Avatar src="https://i.pravatar.cc/150?u=jane" alt="Jane Cooper" fallback="JC" />`.trim(),
      },
    },
  },
  args: {
    src: "https://i.pravatar.cc/150?u=jane",
    alt: "Jane Cooper",
    fallback: "JC",
  },
};

export const InitialsFallback: Story = {
  name: "Initials Fallback",
  parameters: {
    docs: {
      description: { story: "No `src`, or a broken image URL, falls back to whatever `fallback` renders — here, initials." },
      source: {
        language: "tsx",
        code: `<Avatar fallback="JC" />`.trim(),
      },
    },
  },
  args: { fallback: "JC" },
};

export const IconFallback: Story = {
  name: "Icon Fallback",
  parameters: {
    docs: {
      source: {
        language: "tsx",
        code: `<Avatar fallback={<User className="h-4 w-4" />} />`.trim(),
      },
    },
  },
  args: { fallback: <User className="h-4 w-4" /> },
};

export const BrokenImage: Story = {
  name: "Broken Image URL",
  parameters: {
    docs: {
      description: { story: "A `src` that fails to load falls back automatically — no broken-image icon." },
      source: {
        language: "tsx",
        code: `<Avatar src="https://example.com/does-not-exist.jpg" fallback="JC" />`.trim(),
      },
    },
  },
  args: { src: "https://example.com/does-not-exist.jpg", fallback: "JC" },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-3">
      <Avatar size="sm" fallback="SM" />
      <Avatar size="default" fallback="MD" />
      <Avatar size="lg" fallback="LG" />
      <Avatar size="xl" fallback="XL" />
    </div>
  ),
};
