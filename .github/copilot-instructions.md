<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Task Management Application - Development Guidelines

## Project Overview
A production-ready Task Management Application built with TypeScript, React, Vite, and Context API. The application features task creation, editing, deletion, advanced filtering, and user authentication via Auth0.

## Technology Stack
- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **State Management**: React Context API with useState hooks
- **Routing**: React Router v6
- **Authentication**: Auth0 (@auth0/auth0-react)
- **Styling**: CSS3 with scoped component styles
- **Type Safety**: TypeScript with strict mode enabled

## Code Style & Best Practices

### TypeScript Guidelines
- Use strict mode (`strict: true` in tsconfig.json)
- Define interfaces for all data structures in `src/types/index.ts`
- Use functional components with FC<Props> type signature
- Utilize generics for reusable hooks and utilities
- Avoid any type - use unknown and type guards instead

### Component Structure
- Place components in `src/components/` directory
- Each component should have its own TypeScript file and CSS module
- Keep components focused and single-responsibility
- Use React.memo for performance optimization when needed
- Document component props with JSDoc comments

### State Management
- Use Context API via `TaskContext` and `AuthContext`
- Custom hooks should be exported from context files
- Always check if context is available before using
- Handle loading and error states in all async operations

### Form Validation
- Use utility functions from `src/utils/validation.ts`
- Implement inline error feedback
- Validate on both client and server (future)
- Show clear, actionable error messages

### Error Handling
- Use utilities from `src/utils/errorHandling.ts`
- Always wrap async operations in try-catch blocks
- Provide user-friendly error messages
- Log errors to console in development only

## Directory Structure
```
src/
├── components/        # React components with CSS
├── context/          # React Context for state management
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
├── App.tsx           # Main component with routing
├── App.css           # App-level styles
├── main.tsx          # React entry point
└── index.css         # Global styles
```

## Git Workflow
- Use meaningful commit messages describing changes
- Commit frequently with logical groupings
- Reference issue numbers in commit messages when applicable
- Keep commits atomic and focused

## Development Commands
- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm run preview` - Preview production build
- `npm run type-check` - TypeScript validation
- `npm run lint` - Code quality checks

## Auth0 Integration
- Auth0 context wrapper handles authentication state
- User data is typed with Auth0User interface
- Protected routes should check authentication status
- Implement logout functionality in navbar

## Documentation
- Maintain comprehensive README.md
- Add JSDoc comments to functions and components
- Document complex business logic
- Keep API documentation in comments

## Performance Considerations
- Use React.memo for expensive component renders
- Implement code splitting for routes
- Optimize images and assets
- Minimize bundle size

## Testing (Future Implementation)
- Unit tests with Jest
- Component tests with React Testing Library
- Integration tests for Context API
- E2E tests with Cypress

## Environment Variables
- Use VITE_ prefix for frontend variables
- Store in .env.local (never commit)
- Document all required variables in README

## Security Best Practices
- Never store sensitive data in localStorage
- Validate all user inputs
- Use HTTPS in production
- Sanitize user-generated content
- Follow Auth0 security guidelines

## Accessibility
- Use semantic HTML elements
- Include proper ARIA labels
- Maintain keyboard navigation
- Ensure sufficient color contrast
- Test with accessibility tools
