const starterArticles = [
  {
    id: 'react-components',
    title: 'A practical guide to React components',
    category: 'React',
    description: 'Build interfaces that are easier to understand, reuse, and maintain.',
    content: `Components are the building blocks of every React interface. Each component owns a small, focused part of the UI and can be composed with other components to create a complete page.\n\n## Start with a clear responsibility\nA good component does one thing well. Before creating one, ask what it owns: a navigation bar, an article card, or an entire page. Keeping responsibilities focused makes changes easier to reason about.\n\n## Compose, don’t duplicate\nWhen the same interface appears in multiple places, extract it into a reusable component and pass its differences in as props. This keeps visual patterns consistent and reduces maintenance work.\n\n## Keep state close to where it is used\nStore state in the closest common parent that needs it. This makes data flow predictable and helps components stay independent.\n\n## Make accessibility part of the component\nUse semantic elements, descriptive labels, and keyboard-friendly controls. Accessible components are easier for everyone to use.`,
    date: '2025-02-18',
    readTime: '6 min read',
    featured: true,
  },
  {
    id: 'getting-started-vite',
    title: 'Getting started with Vite',
    category: 'Tooling',
    description: 'A quick, no-fuss setup for a modern frontend development workflow.',
    content: `Vite gives you a fast development server and an optimized production build with very little configuration.\n\n## Create a project\nStart with the React template, install dependencies, and run the development server. Vite serves your app locally and updates the browser as you edit.\n\n## Build for production\nRun the build command when you are ready to ship. Vite bundles your application into static assets that can be hosted on any static web server.\n\n## Keep configuration simple\nMost projects can use the defaults. Add plugins or configuration only when your application has a concrete need for them.`,
    date: '2025-02-14',
    readTime: '4 min read',
  },
  {
    id: 'state-with-hooks',
    title: 'Managing state with React Hooks',
    category: 'React',
    description: 'A friendly introduction to useState, effects, and predictable UI.',
    content: `Hooks let function components use React features such as state and effects. The most common starting point is useState.\n\n## State drives the interface\nWhen state changes, React renders the relevant parts of the UI again. Keep state values focused and update them with the setter returned by useState.\n\n## Use effects for external systems\nAn effect synchronizes a component with something outside React, such as a browser event or a network connection. Include the values it depends on and clean up subscriptions when they are no longer needed.\n\n## Prefer derived values\nIf a value can be calculated from existing props or state, calculate it during rendering instead of storing a second copy.`,
    date: '2025-02-10',
    readTime: '5 min read',
  },
  {
    id: 'accessible-forms',
    title: 'Forms that feel effortless',
    category: 'Best practices',
    description: 'Small details that make forms clearer, kinder, and more accessible.',
    content: `A thoughtful form helps people understand what is needed and what will happen next.\n\n## Label every field\nVisible labels make forms easier to scan and provide an accessible name for assistive technology. Placeholder text is not a replacement for a label.\n\n## Explain errors clearly\nPlace useful error messages next to the relevant field. Describe how to fix the problem rather than only saying that something went wrong.\n\n## Keep the path short\nAsk only for information you need. Group related fields and make the primary action easy to find.`,
    date: '2025-02-04',
    readTime: '3 min read',
  },
]

export function readArticles() {
  try {
    const saved = window.localStorage.getItem('papertrail-articles')
    return saved ? JSON.parse(saved) : starterArticles
  } catch (error) {
    console.error('Could not load saved articles:', error)
    return starterArticles
  }
}
