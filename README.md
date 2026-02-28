# Task Management Application

A robust, type-safe task management web application built with **TypeScript**, **React**, and **Vite**. Features include task creation, editing, deletion, real-time filtering, authentication with Auth0, and a clean, responsive user interface.

## 🎯 Features

### Task Management
- ✅ **Task Dashboard**: View all tasks with advanced filtering
- ✅ **Task Creation**: Create new tasks with title, description, priority, and due date
- ✅ **Task Editing**: Update existing tasks with full control
- ✅ **Task Deletion**: Safely delete tasks with confirmation
- ✅ **Task Details**: View comprehensive task information
- ✅ **Status Tracking**: Track task status (To Do, In Progress, Completed)
- ✅ **Priority Levels**: Categorize tasks by priority (Low, Medium, High)
- ✅ **Tags**: Organize tasks with custom tags
- ✅ **Search & Filter**: Filter tasks by status, priority, and search terms

### Authentication & Authorization
- ✅ **Auth0 Integration**: Secure user authentication
- ✅ **User Registration**: Create new user accounts
- ✅ **User Login**: Secure login with Auth0
- ✅ **User Logout**: Logout functionality
- ✅ **Authorization**: Protected routes and user-specific task management

### Technology
- ✅ **TypeScript**: Full type safety with strict mode enabled
- ✅ **React 18**: Modern React with hooks for state management
- ✅ **Context API**: Global state management for tasks and authentication
- ✅ **React Router**: Client-side routing
- ✅ **Vite**: Lightning-fast build tool and dev server
- ✅ **CSS Modules & Scoped Styles**: Component-scoped styling
- ✅ **Responsive Design**: Mobile-first, works on all devices

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/task-app-typescript.git
   cd task-app-typescript
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   VITE_AUTH0_DOMAIN=your-auth0-domain.auth0.com
   VITE_AUTH0_CLIENT_ID=your-auth0-client-id
   VITE_AUTH0_CALLBACK_URL=http://localhost:3000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will open at `http://localhost:3000`

## 📦 Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite development server with hot module replacement (HMR).

### Build
```bash
npm run build
```
Creates an optimized production build in the `dist` directory.

### Preview
```bash
npm run preview
```
Locally preview the production build.

### Type Checking
```bash
npm run type-check
```
Run TypeScript compiler to check for type errors without emitting files.

### Linting
```bash
npm run lint
```
Run ESLint to check for code quality issues.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── TaskDashboard.tsx        # Main task list view
│   ├── TaskDashboard.css
│   ├── TaskDetails.tsx          # Individual task details
│   ├── TaskDetails.css
│   ├── TaskForm.tsx             # Task creation/editing form
│   ├── TaskForm.css
│   ├── AuthPages.tsx            # Login & registration pages
│   └── AuthPages.css
├── context/            # React Context for state management
│   ├── TaskContext.tsx          # Task state & actions
│   └── AuthContext.tsx          # Authentication state
├── types/              # TypeScript type definitions
│   └── index.ts                # Interfaces and types
├── utils/              # Utility functions
│   ├── validation.ts           # Form validation
│   └── errorHandling.ts        # Error handling utilities
├── App.tsx             # Main App component with routing
├── App.css             # App-level styles
├── main.tsx            # React entry point
└── index.css           # Global styles

public/
└── index.html          # HTML entry point

.github/
└── copilot-instructions.md

vite.config.ts         # Vite configuration
tsconfig.json          # TypeScript configuration
tsconfig.node.json     # TypeScript config for Vite
package.json           # Project dependencies
```

## 🔐 Auth0 Setup Guide

To enable authentication with Auth0:

1. **Create an Auth0 account** at https://auth0.com
2. **Create a new Application**:
   - Go to Applications → Applications
   - Click "Create Application"
   - Choose "Single Page Application"
   - Select "React" as the technology
3. **Configure Allowed Callbacks**:
   - In Settings, add `http://localhost:3000` to "Allowed Callback URLs"
   - Add `http://localhost:3000` to "Allowed Logout URLs"
   - Add `http://localhost:3000` to "Allowed Web Origins"
4. **Get your credentials**:
   - Copy your Domain and Client ID
   - Create a `.env.local` file with these values
5. **Update the AuthContext** in `src/context/AuthContext.tsx` with your Auth0 configuration

## 📝 Type Safety

This project uses TypeScript with strict mode enabled:

### Key Type Definitions

```typescript
// Task interface
interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  tags?: string[];
}

// User interface
interface User {
  sub: string;
  name?: string;
  email?: string;
  picture?: string;
  email_verified?: boolean;
}
```

All components are fully typed with React.FC<Props> patterns, ensuring type safety throughout the application.

## 🎨 Styling

The application uses **scoped CSS files** for component styling:
- Each component has its own CSS file
- Global styles in `index.css`
- App-level styles in `App.css`
- Responsive design with mobile-first approach
- Color palette based on Tailwind CSS scheme

## 🔄 State Management

### Context API
- **TaskContext**: Manages all task-related state (create, read, update, delete)
- **AuthContext**: Manages authentication state and user information

Both contexts include:
- State variables
- Action methods
- Custom hooks for accessing context
- Error handling and loading states

### Usage Example
```typescript
import { useTaskContext } from '../context/TaskContext';

function MyComponent() {
  const { tasks, addTask, deleteTask, isLoading } = useTaskContext();
  // Component logic here
}
```

## ✅ Form Validation

The application includes comprehensive form validation:

### Task Validation
- Title: Required, 3-100 characters
- Description: Required, minimum 10 characters
- Due Date: Required, must be in the future
- Priority: Low, Medium, High
- Tags: Optional, comma-separated

### Error Handling
- Inline field-level error messages
- Clear error messages for API failures
- Graceful error recovery
- User-friendly notifications

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 600px
- Tablet: 600px - 1024px
- Desktop: > 1024px

## 🧪 Testing (Future Implementation)

Recommendations for testing:
- Unit tests with Jest
- Component tests with React Testing Library
- E2E tests with Cypress or Playwright
- Type checking with TypeScript

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables in dashboard

### Deploy to AWS, Azure, Google Cloud
Refer to the respective platform's documentation for deploying static sites.

## 🐛 Troubleshooting

### Development Server Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Type Errors
```bash
# Check for type errors
npm run type-check
```

### Build Errors
```bash
# Clean build
rm -rf dist
npm run build
```

## 📚 Learning Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [React Router](https://reactrouter.com/)
- [Auth0 Documentation](https://auth0.com/docs)
- [Context API](https://react.dev/reference/react/useContext)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

Created as a learning project for TypeScript and React development.

## 🎓 Project Goals

This project aims to:
- Demonstrate React best practices with TypeScript
- Showcase Context API for state management
- Implement form validation and error handling
- Integrate third-party authentication (Auth0)
- Build a responsive, production-ready UI
- Maintain clean, maintainable code structure

## 📞 Support

For issues, questions, or contributions, please:
- Open an issue on GitHub
- Check existing documentation
- Review the project structure

---

**Happy Task Managing! 📋✨**
