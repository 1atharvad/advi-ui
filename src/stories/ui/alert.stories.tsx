import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "@/components/ui/alert";

const meta: Meta<typeof Alert> = {
  title: "UI/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
Inline status message — for persistent, in-page context (form validation summaries, page-level warnings, empty-state notices). For transient, out-of-flow notifications, use \`Toast\` instead.

Each variant ships a sensible default icon; pass \`icon\` to override it, or \`icon={null}\` to render no icon at all.

**Props**

| Prop | Type | Default | Description |
|---|---|---|---|
| \`variant\` | \`"default" \\| "success" \\| "error" \\| "warning" \\| "info"\` | \`"default"\` | Color scheme and default icon |
| \`title\` | \`ReactNode\` | — | Optional bold heading |
| \`children\` | \`ReactNode\` | — | Description content |
| \`icon\` | \`ReactNode \\| null\` | — | Override the variant's default icon; \`null\` hides it |
| \`dismissible\` | \`boolean\` | \`false\` | Show a close button that hides the alert |
| \`onDismiss\` | \`() => void\` | — | Called when the dismiss button is clicked |
        `.trim(),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[420px] p-8">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  args: {
    title: "Heads up",
    children: "This is a general-purpose informational alert.",
  },
};

export const Variants: Story = {
  parameters: {
    docs: { description: { story: "All five variants, each with its default icon." } },
  },
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert title="Default">A neutral, informational message.</Alert>
      <Alert variant="success" title="Success">Your changes have been saved.</Alert>
      <Alert variant="error" title="Error">Something went wrong. Please try again.</Alert>
      <Alert variant="warning" title="Warning">This action cannot be undone.</Alert>
      <Alert variant="info" title="Info">A new version is available.</Alert>
    </div>
  ),
};

export const WithoutTitle: Story = {
  name: "Description Only",
  parameters: {
    docs: { description: { story: "`title` is optional — omit it for a single-line message." } },
  },
  args: { variant: "success", children: "Your changes have been saved." },
};

export const Dismissible: Story = {
  parameters: {
    docs: {
      source: {
        language: "tsx",
        code: `<Alert variant="warning" title="Storage almost full" dismissible onDismiss={() => console.log("dismissed")}>
  You're using 90% of your available storage.
</Alert>`.trim(),
      },
    },
  },
  args: {
    variant: "warning",
    title: "Storage almost full",
    children: "You're using 90% of your available storage.",
    dismissible: true,
  },
};

export const NoIcon: Story = {
  name: "No Icon",
  parameters: {
    docs: {
      description: { story: "Pass `icon={null}` to render no icon at all." },
      source: {
        language: "tsx",
        code: `<Alert icon={null} title="Plain alert">No icon, just text.</Alert>`.trim(),
      },
    },
  },
  args: { icon: null, title: "Plain alert", children: "No icon, just text." },
};
