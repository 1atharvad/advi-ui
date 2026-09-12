import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Carousel } from "@/components/ui/carousel";
import { Card, CardImage, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const palette = [
  { bg: "bg-primary", text: "text-primary-foreground" },
  { bg: "bg-secondary", text: "text-secondary-foreground" },
  { bg: "bg-accent", text: "text-accent-foreground" },
  { bg: "bg-muted", text: "text-muted-foreground" },
];

const Slide = ({ label, bg, text }: { label: string; bg: string; text: string }) => (
  <div className={`flex h-64 w-full items-center justify-center ${bg} text-lg font-semibold ${text}`}>
    {label}
  </div>
);

const basicSlides = ["Slide 1", "Slide 2", "Slide 3", "Slide 4"].map((label, i) => (
  <Slide key={label} label={label} {...palette[i % palette.length]} />
));

const meta: Meta<typeof Carousel> = {
  title: "UI/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
A lightweight, dependency-free carousel. Supports swipe/touch gestures, prev/next arrows, dot indicators, looping, and autoplay — no external carousel library required.

Slides are passed as \`children\` — any array of \`ReactNode\`. Each child is wrapped in its own slide container and can be literally anything: an image, a \`Card\`, plain text, a form, another component.

**Props**

| Prop | Type | Default | Description |
|---|---|---|---|
| \`children\` | \`ReactNode[]\` | — | Slides to render, one per array item |
| \`index\` | \`number\` | — | Controlled active slide index |
| \`defaultIndex\` | \`number\` | \`0\` | Uncontrolled initial slide index |
| \`onChange\` | \`(index: number) => void\` | — | Called when the active slide changes |
| \`loop\` | \`boolean\` | \`false\` | Wrap around when navigating past the first/last slide |
| \`autoPlay\` | \`boolean\` | \`false\` | Automatically advance slides on an interval |
| \`autoPlayInterval\` | \`number\` | \`4000\` | Milliseconds between autoplay advances |
| \`showArrows\` | \`boolean\` | \`true\` | Show the prev/next arrow buttons |
| \`showDots\` | \`boolean\` | \`true\` | Show the dot indicators |
| \`className\` | \`string\` | — | Extra class names on the root element |
        `.trim(),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[clamp(6.5rem,calc(100vw-2rem),480px)]">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Carousel>;

export const Basic: Story = {
  parameters: {
    docs: {
      description: { story: "Default usage — arrows and dots are shown, no looping or autoplay." },
      source: {
        language: "tsx",
        code: `
<Carousel>
  <div className="flex h-64 items-center justify-center bg-primary text-lg font-semibold">
    Slide 1
  </div>
  <div className="flex h-64 items-center justify-center bg-secondary text-lg font-semibold">
    Slide 2
  </div>
  <div className="flex h-64 items-center justify-center bg-accent text-lg font-semibold">
    Slide 3
  </div>
</Carousel>`.trim(),
      },
    },
  },
  args: { children: basicSlides },
};

export const Looping: Story = {
  parameters: {
    docs: {
      description: { story: "`loop` wraps navigation around at the first/last slide instead of disabling the arrow." },
      source: {
        language: "tsx",
        code: `
<Carousel loop>
  <div>Slide 1</div>
  <div>Slide 2</div>
  <div>Slide 3</div>
  <div>Slide 4</div>
</Carousel>`.trim(),
      },
    },
  },
  args: { children: basicSlides, loop: true },
};

export const AutoPlay: Story = {
  name: "Auto Play",
  parameters: {
    docs: {
      description: { story: "`autoPlay` advances slides automatically on an interval; combine with `loop` for continuous playback." },
      source: {
        language: "tsx",
        code: `
<Carousel loop autoPlay autoPlayInterval={2500}>
  <div>Slide 1</div>
  <div>Slide 2</div>
  <div>Slide 3</div>
  <div>Slide 4</div>
</Carousel>`.trim(),
      },
    },
  },
  args: { children: basicSlides, loop: true, autoPlay: true, autoPlayInterval: 2500 },
};

export const ArrowsOnly: Story = {
  name: "Arrows Only",
  parameters: {
    docs: {
      description: { story: "Set `showDots={false}` to hide the dot indicators and navigate with arrows only." },
      source: {
        language: "tsx",
        code: `
<Carousel showDots={false}>
  <div>Slide 1</div>
  <div>Slide 2</div>
</Carousel>`.trim(),
      },
    },
  },
  args: { children: basicSlides, showDots: false },
};

export const DotsOnly: Story = {
  name: "Dots Only",
  parameters: {
    docs: {
      description: { story: "Set `showArrows={false}` to hide the arrow buttons and navigate with dots only." },
      source: {
        language: "tsx",
        code: `
<Carousel showArrows={false}>
  <div>Slide 1</div>
  <div>Slide 2</div>
</Carousel>`.trim(),
      },
    },
  },
  args: { children: basicSlides, showArrows: false },
};

export const MixedContent: Story = {
  name: "Mixed Content",
  parameters: {
    docs: {
      description: {
        story:
          "`children` accepts any `ReactNode` — mix images, cards, and plain text in the same carousel.",
      },
      source: {
        language: "tsx",
        code: `
<Carousel loop>
  <img
    src="/banner-1.jpg"
    alt="Product banner"
    className="h-64 w-full object-cover"
  />

  <Card>
    <CardImage src="/product.jpg" alt="Product" />
    <CardContent>
      <CardTitle>Wireless Headphones</CardTitle>
      <CardDescription>Noise-cancelling, 30h battery life.</CardDescription>
    </CardContent>
  </Card>

  <div className="flex h-64 flex-col items-center justify-center gap-3 bg-muted p-8 text-center">
    <p className="w-full text-lg font-semibold">Free shipping on orders over $50</p>
    <Badge variant="secondary">Limited time</Badge>
  </div>
</Carousel>`.trim(),
      },
    },
  },
  args: {
    children: [
      <div
        key="banner"
        className="flex h-64 w-full items-center justify-center bg-primary text-lg font-semibold text-primary-foreground"
      >
        Image slide
      </div>,
      <Card key="card" className="h-64 overflow-hidden">
        <CardImage
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=480&h=140&fit=crop"
          alt="Wireless headphones"
          className="h-36 w-full object-cover"
        />
        <CardContent>
          <CardTitle>Wireless Headphones</CardTitle>
          <CardDescription>Noise-cancelling, 30h battery life.</CardDescription>
        </CardContent>
      </Card>,
      <div
        key="promo"
        className="flex h-64 flex-col items-center justify-center gap-3 bg-muted p-8 text-center"
      >
        <p className="w-full text-lg font-semibold text-muted-foreground">Free shipping on orders over $50</p>
        <Badge variant="secondary">Limited time</Badge>
      </div>,
    ],
    loop: true,
  },
};

export const Controlled: Story = {
  parameters: {
    docs: {
      description: { story: "Controlled via `index` + `onChange` — the active slide is driven by external state." },
      source: {
        language: "tsx",
        code: `
const [active, setActive] = useState(0);

<Carousel index={active} onChange={setActive} loop>
  <div>Slide 1</div>
  <div>Slide 2</div>
  <div>Slide 3</div>
  <div>Slide 4</div>
</Carousel>`.trim(),
      },
    },
  },
  render: () => {
    const [active, setActive] = useState(0);
    return (
      <div className="flex flex-col gap-3">
        <p className="text-xs text-muted-foreground">Active slide: {active + 1}</p>
        <Carousel index={active} onChange={setActive} loop>
          {basicSlides}
        </Carousel>
      </div>
    );
  },
};
