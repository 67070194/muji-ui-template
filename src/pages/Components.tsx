import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Link } from "react-router-dom";

export default function Components() {
  const componentList = [
    { name: "Accordion", description: "Collapsible content sections" },
    { name: "Alert Dialog", description: "Modal dialog for important messages" },
    { name: "Alert", description: "Attention-grabbing messages" },
    { name: "Aspect Ratio", description: "Maintain consistent aspect ratios" },
    { name: "Avatar", description: "User profile images" },
    { name: "Badge", description: "Small status indicators" },
    { name: "Breadcrumb", description: "Navigation hierarchy" },
    { name: "Button", description: "Clickable actions" },
    { name: "Calendar", description: "Date picker" },
    { name: "Card", description: "Flexible content containers" },
    { name: "Carousel", description: "Slideshow component" },
    { name: "Chart", description: "Data visualization" },
    { name: "Checkbox", description: "Binary selection input" },
    { name: "Collapsible", description: "Expandable content areas" },
    { name: "Command", description: "Command palette" },
    { name: "Context Menu", description: "Right-click menus" },
    { name: "Dialog", description: "Modal overlays" },
    { name: "Drawer", description: "Side panel" },
    { name: "Dropdown Menu", description: "Action menus" },
    { name: "Form", description: "Form handling with validation" },
    { name: "Hover Card", description: "Hoverable popovers" },
    { name: "Input", description: "Text input fields" },
    { name: "Input OTP", description: "One-time password input" },
    { name: "Label", description: "Form field labels" },
    { name: "Menubar", description: "Application menu" },
    { name: "Navigation Menu", description: "Site navigation" },
    { name: "Pagination", description: "Page navigation" },
    { name: "Popover", description: "Floating content" },
    { name: "Progress", description: "Progress indicators" },
    { name: "Radio Group", description: "Single selection from options" },
    { name: "Resizable", description: "Resizable panels" },
    { name: "Scroll Area", description: "Custom scrollbars" },
    { name: "Select", description: "Dropdown selection" },
    { name: "Separator", description: "Visual dividers" },
    { name: "Sheet", description: "Side panel overlay" },
    { name: "Sidebar", description: "Navigation sidebar" },
    { name: "Skeleton", description: "Loading placeholders" },
    { name: "Slider", description: "Range input" },
    { name: "Sonner", description: "Toast notifications" },
    { name: "Switch", description: "Toggle control" },
    { name: "Table", description: "Data tables" },
    { name: "Tabs", description: "Tabbed content" },
    { name: "Textarea", description: "Multi-line text input" },
    { name: "Toast", description: "Notification messages" },
    { name: "Toggle Group", description: "Multi-toggle controls" },
    { name: "Toggle", description: "On/off button" },
    { name: "Tooltip", description: "Helpful hints" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-semibold">Muji UI Template</h1>
            <Badge variant="secondary">v1.0.0</Badge>
          </div>
          <nav className="flex items-center gap-6">
            <Link to="/" className="text-sm hover:text-primary">
              Home
            </Link>
            <Link to="/components" className="text-sm hover:text-primary">
              Components
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      {/* Page Header */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-4xl font-bold tracking-tight">Component Library</h2>
          <p className="text-lg text-muted-foreground">
            {componentList.length}+ accessible, customizable components included in this template.
          </p>
        </div>
      </section>

      {/* Component Grid */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {componentList.map((component) => (
            <Card key={component.name} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{component.name}</CardTitle>
                <CardDescription className="text-sm">
                  {component.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 pb-16">
        <Card className="max-w-2xl mx-auto text-center">
          <CardHeader>
            <CardTitle>Need More Components?</CardTitle>
            <CardDescription>
              Add any additional shadcn/ui components with a single command
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <code className="bg-muted px-4 py-2 rounded text-sm block">
              npx shadcn@latest add [component-name]
            </code>
            <Button asChild>
              <a
                href="https://ui.shadcn.com/docs/components"
                target="_blank"
                rel="noopener noreferrer"
              >
                Browse All Components
              </a>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>Built with React, TypeScript, Tailwind CSS, and shadcn/ui</p>
        </div>
      </footer>
    </div>
  );
}
