# Quick Start Guide

Get your new project running in under 2 minutes!

## Step 1: Copy This Template

```bash
# Copy the template folder to your new project location
cp -r muji-ui-template my-awesome-project
cd my-awesome-project
```

## Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages (React, TypeScript, Tailwind CSS, shadcn/ui components, etc.)

## Step 3: Start Development

```bash
npm run dev
```

Open your browser to `http://localhost:5173` - you should see the template running!

## Step 4: Customize

### Change the Project Name
Edit `package.json`:
```json
{
  "name": "my-awesome-project",
  ...
}
```

### Customize Colors
Edit `src/index.css` - look for the `:root` section:
```css
:root {
  --background: 30 20% 99%;  /* Change these HSL values */
  --primary: 20 15% 25%;     /* H: 0-360, S: 0-100%, L: 0-100% */
}
```

### Add Your First Page
Create a new file in `src/pages/MyPage.tsx`:
```tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function MyPage() {
  return (
    <div className="container mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle>My First Page</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Hello World!</p>
        </CardContent>
      </Card>
    </div>
  );
}
```

Add route in `src/App.tsx`:
```tsx
import MyPage from "./pages/MyPage";

// In the Routes section:
<Route path="/my-page" element={<MyPage />} />
```

## Common Tasks

### Add More Components
```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add data-table
```

### Toggle Dark Mode
The `ThemeToggle` component is already included. Use it in your layouts:
```tsx
import { ThemeToggle } from "@/components/ThemeToggle";

<ThemeToggle />
```

### Build for Production
```bash
npm run build
```

Output will be in `dist/` directory.

## Need Help?

- Check the main [README.md](./README.md) for detailed documentation
- Browse [shadcn/ui docs](https://ui.shadcn.com/docs) for component usage
- View [Tailwind CSS docs](https://tailwindcss.com/docs) for styling

---

**That's it!** You're ready to build your application. Happy coding! 🚀
