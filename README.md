# OpenCode Dotfiles

My personal collection of custom OpenCode AI plugins and agent configurations for enhanced development workflows.

## 📦 What's Inside

This repository contains custom configurations and plugins for [OpenCode AI](https://opencode.ai/), organized to streamline development tasks, maintain code quality, and automate common workflows.

### Plugins

#### AWS Auth Plugin
**File**: `opencode/plugin/aws-auth.ts`

Automates AWS SSO authentication and maintains active sessions throughout your development work.

**Features:**
- Automatic AWS SSO login on initialization
- Auto-refresh authentication every hour
- Prevents session timeouts during long development sessions

**Configuration:**
Replace `YOUR_PROFILE_NAME` with your AWS SSO profile name in the plugin file.

### Agent Configurations

#### Code Audit Agent
**File**: `opencode/agent/audit.md`

An elite code quality auditor that analyzes your codebase for:
- **Code Quality**: Identifies code smells, anti-patterns, and technical debt
- **Architecture**: Evaluates SOLID principles and design patterns
- **Naming Conventions**: Enforces consistent naming across files, variables, functions, and components
- **Complexity Management**: Flags overly complex functions and suggests refactoring strategies
- **Security**: Reviews for vulnerabilities and defensive programming practices
- **Performance**: Assesses resource efficiency and optimization opportunities

**Key Capabilities:**
- Comprehensive code quality assessment
- Function and component complexity analysis (cyclomatic complexity, line count guidelines)
- Detailed naming convention enforcement (camelCase, PascalCase, kebab-case, etc.)
- Specific refactoring recommendations

#### Frontend Design Agent
**File**: `opencode/agent/fe-design.md`

A specialized frontend UI architect focused exclusively on UI/UX design and component creation.

**Features:**
- **Component Architecture**: Creates modular, reusable UI components
- **Responsive Design**: Mobile-first approach across all device sizes (320px - 1440px+)
- **Accessibility**: WCAG 2.1 Level AA compliance with proper ARIA attributes
- **shadcn/ui Integration**: Prioritizes shadcn/ui components for form elements, buttons, dialogs, and more

**Scope:**
- ✅ UI component design and implementation
- ✅ Component reusability and composition patterns
- ✅ Responsive layouts and accessibility
- ❌ Business logic and state management
- ❌ API integration

## 🚀 Getting Started

### Prerequisites

- [OpenCode AI](https://opencode.ai/) installed
- Node.js and pnpm installed
- AWS CLI configured (for AWS Auth plugin)

### Installation

1. Clone this repository:
```bash
git clone https://github.com/yourusername/opencodedotfiles.git
cd opencodedotfiles
```

2. Install dependencies:
```bash
pnpm install
```

3. Configure the AWS Auth plugin:
   - Open `opencode/plugin/aws-auth.ts`
   - Replace `YOUR_PROFILE_NAME` with your AWS SSO profile name

4. Link your configurations to OpenCode AI (follow OpenCode AI documentation for specific steps)

## 🔧 Usage

### Using Agents

The agent configurations are automatically available in OpenCode AI once properly configured. Simply reference them in your workflows:

- **Code Audit**: Run comprehensive code quality reviews
- **Frontend Design**: Create and optimize UI components

### Using Plugins

Plugins run automatically when OpenCode AI starts. The AWS Auth plugin will:
1. Prompt for AWS SSO login on initialization
2. Automatically refresh your session every hour

## 📝 Customization

Feel free to customize these configurations to match your workflow:

- **Agent Prompts**: Edit the `.md` files in `opencode/agent/` to adjust agent behavior, temperature, or model selection
- **Plugins**: Modify `opencode/plugin/` files to add new functionality or adjust timing/behavior
- **Add More**: Create additional agents or plugins following the same structure

## 🤝 Contributing

This is a personal dotfiles repository, but feel free to fork it and adapt it to your needs! If you have suggestions or improvements, issues and pull requests are welcome.

## 📄 License

ISC License - see [LICENSE](LICENSE) file for details.

Copyright (c) 2025, Azula9713

## 🔗 Resources

- [OpenCode AI Documentation](https://opencode.ai/)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [AWS CLI SSO Configuration](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)

---

**Note**: This repository is designed for personal use but shared publicly to help others structure their OpenCode AI configurations. Adapt it to your specific needs and workflow preferences.
