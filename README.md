# Muji UI Template

A minimal, Muji-inspired UI template built with React, TypeScript, Tailwind CSS, and shadcn/ui. Features 50+ accessible components with a clean, warm color palette perfect for modern web applications.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **50+ Pre-built Components** - All shadcn/ui components included and ready to use
- **Muji-Inspired Design** - Warm, neutral color palette with minimal aesthetics
- **Dark Mode** - Built-in theme switching with gray-based dark mode
- **Fully Typed** - Complete TypeScript support
- **Accessible** - Built on Radix UI primitives with ARIA compliance
- **Customizable** - Easy-to-modify design tokens using CSS variables
- **Production Ready** - Optimized build with Vite

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component library
- **Radix UI** - Accessible primitives
- **Vite** - Build tool
- **React Router** - Client-side routing
- **TanStack Query** - Data fetching (optional)

## Quick Start

### 1. Clone or Copy This Template

```bash
# Clone from your repository
git clone your-template-repo my-new-project
cd my-new-project

# Or simply copy the folder
cp -r muji-ui-template my-new-project
cd my-new-project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see your app.

### 4. Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## Project Structure

```
muji-ui-template/
├── src/
│   ├── components/
│   │   ├── ui/              # 50+ shadcn/ui components
│   │   ├── ThemeProvider.tsx
│   │   └── ThemeToggle.tsx
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── pages/               # Page components
│   ├── index.css            # Design system & theme
│   ├── App.tsx              # Main app component
│   └── main.tsx             # Entry point
├── components.json          # shadcn/ui config
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite config
└── package.json
```

## Customization

### Changing Colors

All colors are defined in `src/index.css` using CSS variables with HSL format. Edit the `:root` section for light mode and `.dark` for dark mode:

```css
:root {
  /* Primary colors - edit these values */
  --background: 30 20% 99%;        /* Warm off-white */
  --foreground: 20 10% 15%;        /* Dark brown-gray */
  --primary: 20 15% 25%;           /* Medium brown */
  --secondary: 30 15% 96%;         /* Light beige */

  /* Adjust hue (0-360), saturation (0-100%), lightness (0-100%) */
}
```

**Pro tip:** Change the hue values to create different color schemes:
- Blue: `210-230`
- Green: `120-150`
- Purple: `270-300`
- Orange: `20-40`

### Adding New Components

Use the shadcn CLI to add more components:

```bash
# Add a single component
npx shadcn@latest add dropdown-menu

# Add multiple components
npx shadcn@latest add dropdown-menu dialog alert
```

Browse all available components at [ui.shadcn.com](https://ui.shadcn.com/docs/components).

### Modifying Existing Components

All components are in `src/components/ui/`. Since they're just files in your project, you can edit them directly:

```typescript
// Example: Customize the Button component
// Edit: src/components/ui/button.tsx

const buttonVariants = cva(
  "inline-flex items-center justify-center...",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        // Add your custom variant here
        custom: "bg-gradient-to-r from-blue-500 to-purple-600",
      },
    },
  }
);
```

### Changing Fonts

Edit `src/index.css` to use different fonts:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');

body {
  font-family: 'Your Font', system-ui, sans-serif;
}
```

## Available Components

### Layout & Navigation
- Accordion
- Breadcrumb
- Card
- Collapsible
- Menubar
- Navigation Menu
- Resizable Panels
- Separator
- Sidebar
- Tabs

### Forms & Inputs
- Button
- Calendar
- Checkbox
- Command
- Form
- Input
- Input OTP
- Label
- Radio Group
- Select
- Slider
- Switch
- Textarea

### Overlays & Modals
- Alert Dialog
- Context Menu
- Dialog
- Drawer
- Dropdown Menu
- Hover Card
- Popover
- Sheet
- Tooltip

### Feedback & Status
- Alert
- Badge
- Progress
- Skeleton
- Toast / Sonner

### Data Display
- Avatar
- Aspect Ratio
- Carousel
- Chart
- Pagination
- Scroll Area
- Table
- Toggle / Toggle Group

## Usage Examples

### Basic Layout with Card

```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome</CardTitle>
        <CardDescription>Get started with your new project</CardDescription>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  );
}
```

### Form with Validation

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  email: z.string().email(),
});

function MyForm() {
  const form = useForm({
    resolver: zodResolver(formSchema),
  });

  return (
    <Form {...form}>
      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl>
              <Input placeholder="you@example.com" {...field} />
            </FormControl>
          </FormItem>
        )}
      />
      <Button type="submit">Submit</Button>
    </Form>
  );
}
```

### Toast Notifications

```tsx
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

function MyComponent() {
  const { toast } = useToast();

  return (
    <Button
      onClick={() => {
        toast({
          title: "Success!",
          description: "Your action was completed.",
        });
      }}
    >
      Show Toast
    </Button>
  );
}
```

## Tips & Best Practices

### 1. Use Semantic Tokens
Prefer semantic color names over specific ones:
```tsx
// Good
<div className="bg-background text-foreground">

// Avoid
<div className="bg-white text-black">
```

### 2. Leverage Variants
Components support variants for different styles:
```tsx
<Button variant="outline" size="lg">Click me</Button>
```

### 3. Compose Components
Build complex UIs by composing smaller components:
```tsx
<Card>
  <CardHeader>
    <CardTitle>...</CardTitle>
  </CardHeader>
  <CardContent>
    <Tabs>...</Tabs>
  </CardContent>
</Card>
```

### 4. Dark Mode
The theme automatically switches between light and dark mode. Use the `ThemeToggle` component or call `setTheme()`:
```tsx
import { useTheme } from "@/components/ThemeProvider";

const { setTheme } = useTheme();
setTheme("dark");
```

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

All components are built with accessibility in mind:
- Keyboard navigation support
- ARIA attributes
- Screen reader friendly
- Focus management
- High contrast mode support

## License

MIT License - feel free to use this template for any project.

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com/docs/primitives)
- [React Documentation](https://react.dev)

## Acknowledgments

- Design inspiration from [Muji](https://www.muji.com/)
- Components by [shadcn](https://twitter.com/shadcn)
- Built on [Radix UI](https://www.radix-ui.com/) primitives

---

**Happy building!** If you have questions or need help, consult the [shadcn/ui documentation](https://ui.shadcn.com/docs) or create an issue in your repository.
