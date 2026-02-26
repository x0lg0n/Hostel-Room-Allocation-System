# 🤝 Contributing to Smart Hostel Room Allocation System

Thank you for your interest in contributing to the **Smart Hostel Room Allocation System**! We welcome contributions from everyone, whether you're fixing bugs, adding new features, improving documentation, or suggesting ideas.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Making Changes](#making-changes)
- [Pull Request Guidelines](#pull-request-guidelines)
- [Coding Standards](#coding-standards)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Issue Reporting](#issue-reporting)
- [Community](#community)

---

## 📜 Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md) to maintain a welcoming and inclusive community.

**Our Pledge:**
- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Keep discussions professional and on-topic

---

## 🚀 Getting Started

### 1. Prerequisites

Before contributing, ensure you have:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **Git** installed ([Download](https://git-scm.com/))
- A **GitHub** account
- Basic knowledge of **React**, **TypeScript**, and **Next.js**

### 2. Fork the Repository

1. Click the **Fork** button at the top-right of the repository
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/hostel-room-allocation.git
   cd hostel-room-allocation/frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Verify everything works:
   ```
   Open http://localhost:3000
   ```

### 3. Set Up Upstream

Keep your fork synced with the main repository:

```bash
# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/hostel-room-allocation.git

# Fetch upstream changes
git fetch upstream

# Merge upstream main into your local main
git checkout main
git merge upstream/main
git push origin main
```

---

## 💡 How to Contribute

### Ways to Contribute

| Type | Description | Examples |
|------|-------------|----------|
| 🐛 **Bug Fixes** | Fix reported issues | UI glitches, logic errors, crashes |
| ✨ **New Features** | Add new functionality | Export data, print reports, advanced filters |
| 📝 **Documentation** | Improve docs | README, comments, tutorials |
| 🎨 **UI/UX** | Enhance design | Better layouts, animations, accessibility |
| 🧪 **Testing** | Add tests | Unit tests, integration tests |
| 🔧 **Refactoring** | Improve code quality | Clean code, performance optimizations |
| 🌍 **Translations** | Add language support | i18n implementations |
| 📦 **Performance** | Optimize speed | Faster rendering, smaller bundle |

### Finding Issues to Work On

1. Browse [Issues](../../issues)
2. Look for labels:
   - `good first issue` - Perfect for beginners
   - `help wanted` - Need community help
   - `bug` - Something needs fixing
   - `enhancement` - New feature request
3. Comment on the issue to claim it
4. Wait for maintainer assignment

---

## 🛠️ Development Setup

### 1. Create a Branch

```bash
# Ensure you're on main branch
git checkout main

# Create a new branch
git checkout -b feature/your-feature-name
```

**Branch Naming Convention:**
- `feature/add-export-functionality`
- `fix/room-allocation-bug`
- `docs/update-readme`
- `refactor/optimize-storage`

### 2. Make Your Changes

- Edit files in your branch
- Test thoroughly in development mode
- Ensure no console errors or warnings

### 3. Run Quality Checks

```bash
# Type check
npx tsc --noEmit

# Lint code
npm run lint

# Build production
npm run build

# Test locally
npm run dev
```

### 4. Commit Your Changes

```bash
# Stage changes
git add .

# Commit with clear message
git commit -m "feat: add export functionality for room data"
```

### 5. Push to GitHub

```bash
git push origin feature/your-feature-name
```

---

## 📥 Pull Request Guidelines

### Before Submitting

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Tests added/updated (if applicable)
- [ ] Documentation updated
- [ ] No console errors or warnings
- [ ] Build passes successfully

### Creating a PR

1. Go to your fork on GitHub
2. Click **Compare & pull request**
3. Fill out the PR template:
   - **Title:** Clear and descriptive
   - **Description:** What changes and why
   - **Related Issue:** Link to issue (e.g., `Fixes #123`)
   - **Screenshots:** For UI changes
   - **Testing Done:** How you tested

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
Describe how you tested this

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] No console errors
- [ ] Build passes
```

### Review Process

1. **Automated Checks:** Build and lint must pass
2. **Maintainer Review:** Code quality and functionality
3. **Feedback:** Address any review comments
4. **Approval:** PR gets merged

---

## 📏 Coding Standards

### TypeScript

- Use strict mode
- Define types for all variables and functions
- Avoid `any` type
- Use interfaces for objects

```typescript
// ✅ Good
interface Room {
  id: string;
  capacity: number;
}

// ❌ Avoid
const room: any = {};
```

### React Components

- Use functional components with hooks
- Keep components small and focused
- Use meaningful prop names

```typescript
// ✅ Good
interface AddRoomProps {
  onRoomAdded: () => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export default function AddRoom({ onRoomAdded, showToast }: AddRoomProps) {
  // Component logic
}
```

### Styling (Tailwind CSS)

- Use Tailwind utility classes
- Follow mobile-first approach
- Support dark mode

```tsx
// ✅ Good
<div className="bg-white dark:bg-zinc-900 p-4 rounded-lg shadow-md">
  Content
</div>
```

### File Organization

```
components/
├── ComponentName.tsx      # Component code
└── ComponentName.test.tsx # Tests (future)

utils/
└── utility.ts             # Helper functions

types/
└── index.ts               # TypeScript interfaces
```

---

## 📝 Commit Message Guidelines

Follow [Conventional Commits](https://www.conventionalcommits.org/)

### Format

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Types

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation changes |
| `style` | Code style (formatting, semicolons) |
| `refactor` | Code refactoring |
| `test` | Adding tests |
| `chore` | Build/config changes |
| `perf` | Performance improvements |

### Examples

```bash
feat: add export functionality for room data
fix: resolve allocation algorithm edge case
docs: update README with deployment guide
style: format code with prettier
refactor: extract storage logic to utility
test: add unit tests for allocation logic
chore: update dependencies
perf: optimize room filtering performance
```

---

## 🐛 Issue Reporting

### Before Reporting

- Search existing issues to avoid duplicates
- Check if issue exists in latest version
- Gather information (browser, steps to reproduce)

### Bug Report Template

```markdown
**Describe the bug**
Clear description of what's wrong

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should happen

**Screenshots**
If applicable

**Environment:**
- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Version: [e.g., 1.0.0]

**Additional context**
Any other details
```

### Feature Request Template

```markdown
**Is your feature request related to a problem?**
Description of the problem

**Describe the solution**
What you want to happen

**Describe alternatives**
Other solutions you considered

**Additional context**
Any other details
```

---

## 🎓 Learning Resources

New to open source? Here's help:

- [First Contributions](https://firstcontributions.github.io/)
- [How to Contribute to Open Source](https://opensource.guide/how-to-contribute/)
- [GitHub Flow](https://guides.github.com/introduction/flow/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

## 🏆 Recognition

Contributors will be recognized in:

- **README.md** - Contributors section
- **GitHub Contributors Graph** - Visible on repository
- **Release Notes** - Mentioned in changelogs

---

## 💬 Community

Get in touch:

- 💬 **Discussions:** GitHub Discussions tab
- 🐛 **Issues:** GitHub Issues
- 📧 **Email:** [Your Email]

---

## ❓ FAQ

**Q: I'm new to open source. Can I still contribute?**

A: Absolutely! Start with `good first issue` labels. We're happy to help.

**Q: How long does PR review take?**

A: Usually 2-5 days. Be patient and use the time to explore other issues.

**Q: Can I work on multiple issues?**

A: Yes! Just communicate clearly and don't block others.

**Q: What if my PR is rejected?**

A: Don't worry! We'll explain why and help you improve.

---

## 📄 License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).

---

<div align="center">

**Thank you for contributing to Smart Hostel Room Allocation System! 🎉**

Every contribution, no matter how small, makes a difference.

[⬆ Back to Top](#contributing-to-smart-hostel-room-allocation-system)

</div>
