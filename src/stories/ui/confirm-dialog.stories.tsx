import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Button } from "@/components/ui/button";

const meta: Meta<typeof ConfirmDialog> = {
  title: "UI/ConfirmDialog",
  component: ConfirmDialog,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
A generic "are you sure?" confirmation dialog — covers the common delete/destructive-action confirmation case so each app doesn't hand-roll its own copy. Built on top of \`Modal\` (reusing its portal, GSAP animation, and focus-trap behavior) rather than a separate overlay implementation.

**Props**

| Prop | Type | Default | Description |
|---|---|---|---|
| \`open\` | \`boolean\` | — | Controlled open state |
| \`onOpenChange\` | \`(open: boolean) => void\` | — | Called when the dialog should open or close |
| \`title\` | \`string\` | — | Dialog heading |
| \`message\` | \`ReactNode\` | — | Lead-in sentence |
| \`itemLabel\` | \`string\` | — | The specific item being acted on, rendered in a highlighted box |
| \`confirmText\` | \`string\` | \`"Confirm"\` | Confirm button label |
| \`cancelText\` | \`string\` | \`"Cancel"\` | Cancel button label |
| \`variant\` | \`"destructive" \\| "default"\` | \`"destructive"\` | Visual intent of the confirm button |
| \`icon\` | \`ReactNode\` | — | Icon rendered in the confirm button |
| \`onCancel\` | \`() => void\` | — | Called after the dialog closes via Cancel/Escape/overlay click |
| \`onConfirm\` | \`() => void \\| Promise<void>\` | — | May be async — the confirm button shows a pending state until it resolves, then the dialog closes |
        `.trim(),
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ConfirmDialog>;

export const DeleteConfirmation: Story = {
  name: "Delete Confirmation",
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-8">
        <Button variant="destructive" onClick={() => setOpen(true)}>
          Delete variable
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          title="Delete variable"
          message="Are you sure you want to delete:"
          itemLabel="DATABASE_URL"
          confirmText="Delete"
          onConfirm={() => setOpen(false)}
        />
      </div>
    );
  },
};

export const AsyncConfirm: Story = {
  name: "Async Confirm",
  parameters: {
    docs: {
      description: { story: "`onConfirm` can be async — the confirm button shows a pending state (\"Working…\") until it resolves, then the dialog closes automatically." },
    },
  },
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-8">
        <Button variant="destructive" onClick={() => setOpen(true)}>
          Delete account
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          title="Delete account"
          message="This action cannot be undone. This will permanently delete your account."
          confirmText="Delete account"
          onConfirm={() => new Promise((resolve) => setTimeout(resolve, 1500))}
        />
      </div>
    );
  },
};

export const DefaultVariant: Story = {
  name: "Default Variant",
  parameters: {
    docs: { description: { story: "`variant=\"default\"` for non-destructive confirmations." } },
  },
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-8">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Publish changes
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          title="Publish changes"
          message="This will make your changes visible to everyone."
          variant="default"
          confirmText="Publish"
          onConfirm={() => setOpen(false)}
        />
      </div>
    );
  },
};
