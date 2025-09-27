# 🚀 Bairu Landing Page

A modern React application built with the latest frontend technologies for optimal developer experience and performance.

## 🛠️ Tech Stack

- **[React 19](https://react.dev/)** - A JavaScript library for building user interfaces
- **[Vite](https://vite.dev/)** - Next generation frontend tooling
- **[TypeScript](https://www.typescriptlang.org/)** - JavaScript with syntax for types
- **[shadcn/ui](https://ui.shadcn.com/)** - Beautifully designed components built with Radix UI and Tailwind CSS
- **[Tailwind CSS](https://tailwindcss.com/)** - A utility-first CSS framework
- **[Lucide React](https://lucide.dev/)** - Beautiful & consistent icon toolkit

## ✨ Features

- ⚡ **Lightning Fast** - Powered by Vite for instant hot module replacement
- 🎨 **Modern UI** - Beautiful components with shadcn/ui and Tailwind CSS
- 🔧 **TypeScript** - Full type safety and excellent developer experience
- 📱 **Responsive** - Mobile-first design that works on all devices
- 🌙 **Dark Mode Ready** - Built-in dark mode support with CSS variables
- 🎯 **Accessible** - Components built with accessibility in mind

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/
│   └── ui/              # shadcn/ui components
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts         # Utility functions
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles with Tailwind directives
```

## 🎨 Customization

### Adding New shadcn/ui Components

This project is configured to work with shadcn/ui components. To add new components manually:

1. Create the component in `src/components/ui/`
2. Follow the shadcn/ui patterns and use the `cn` utility function
3. Import and use in your components

### Styling

The project uses Tailwind CSS for styling. You can:

- Modify the theme in `tailwind.config.js`
- Customize CSS variables in `src/index.css`
- Add custom components in the `@layer components` directive

## 📝 License

This project is licensed under the MIT License.
