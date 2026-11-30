import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PasswordInput } from "@/components/ui/password-input";

const meta: Meta<typeof PasswordInput> = {
  title: "UI/PasswordInput",
  component: PasswordInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Drop-in replacement for \`Input\` on password/secret fields — adds a built-in reveal/hide toggle instead of every consumer hand-rolling the same \`relative\` wrapper + absolutely-positioned icon button.

Structurally independent from \`Input\` (not a wrapper around it) — \`Input\`'s own wrapper renders label/input/description stacked in one block, so nesting it inside a single \`position: relative\` container would center the toggle against that whole block instead of just the input row. \`PasswordInput\` mirrors \`Input\`'s classes and behavior directly so the icon always aligns correctly regardless of whether \`label\`/\`description\` are present.

**Props**

| Prop | Type | Default | Description |
|---|---|---|---|
| \`label\` | \`string\` | — | Label above the field |
| \`description\` | \`string\` | — | Helper text below the field (hidden when \`error\` is present) |
| \`validate\` | \`(value: string) => string \\| null\` | — | Return an error message, or \`null\` to clear it |
| \`onValueChange\` | \`(value: string) => void\` | — | Called with the raw value on every change |
| \`defaultVisible\` | \`boolean\` | \`false\` | Show the value in plain text on initial render |
        `.trim(),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PasswordInput>;

export const Default: Story = {
  args: { label: "Password", placeholder: "Enter your password" },
};

export const WithDescription: Story = {
  name: "With Description",
  args: {
    label: "New password",
    description: "Must be at least 8 characters.",
    placeholder: "Enter a new password",
  },
};

export const WithValidation: Story = {
  name: "With Validation",
  parameters: {
    docs: {
      description: { story: "`validate` runs on every change and renders its return value as an error, replacing `description`." },
      source: {
        language: "tsx",
        code: `
<PasswordInput
  label="Password"
  validate={(v) => (v.length > 0 && v.length < 8 ? "Must be at least 8 characters" : null)}
/>`.trim(),
      },
    },
  },
  args: {
    label: "Password",
    validate: (v: string) => (v.length > 0 && v.length < 8 ? "Must be at least 8 characters" : null),
  },
};

export const DefaultVisible: Story = {
  name: "Default Visible",
  parameters: {
    docs: { description: { story: "`defaultVisible` starts the field unmasked." } },
  },
  args: { label: "Password", defaultVisible: true, defaultValue: "hunter2" },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState("");
    return (
      <div className="flex flex-col gap-2">
        <PasswordInput label="Password" value={value} onValueChange={setValue} />
        <p className="text-xs text-muted-foreground">Length: {value.length}</p>
      </div>
    );
  },
};
