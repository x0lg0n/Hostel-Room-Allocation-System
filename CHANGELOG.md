# 📝 Changelog

All notable changes to the **Smart Hostel Room Allocation System** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned Features
- Export room data to JSON
- Import room data from JSON
- Print-friendly room reports
- Room occupancy history tracking
- Bulk room operations
- Advanced multi-criteria search
- Room images/thumbnails support
- Maintenance status tracking
- Waiting list for rooms

### Under Consideration
- IndexedDB for larger datasets
- PWA support for offline use
- Multi-language support (i18n)
- Accessibility improvements (WCAG 2.1)

---

## [1.0.0] - 2026-02-26

### ✨ Added
- **Room Management**
  - Add rooms with unique numbers
  - Set capacity, AC, and washroom facilities
  - View all rooms in responsive table
  - Delete available rooms
  - Room status tracking (Available/Allocated)

- **Smart Allocation**
  - Automatic room allocation algorithm
  - Preference-based filtering (AC, Washroom)
  - Optimal room selection (smallest suitable first)
  - "Allocated To" field for occupant tracking
  - Allocation result display with details

- **Search & Filter**
  - Filter by minimum capacity
  - Filter by AC availability
  - Filter by washroom availability
  - Real-time filtering without page reload

- **Room Status Dashboard**
  - Side-by-side Available vs Allocated view
  - Quick deallocation ("Free Up") feature
  - Color-coded sections (Green/Blue)
  - Scrollable room lists

- **UI/UX**
  - Responsive design (mobile, tablet, desktop)
  - Dark mode support (auto-detect)
  - Toast notifications (success/error)
  - Modern, clean interface
  - Accessible components with ARIA labels

- **Data Persistence**
  - localStorage-based storage
  - Data survives page refresh
  - No backend required

- **Documentation**
  - Comprehensive README
  - Contributing guidelines
  - Code of Conduct
  - Security policy
  - Issue templates
  - PR template

### 🛠️ Technical
- Next.js 16 with App Router
- React 19 with hooks
- TypeScript for type safety
- Tailwind CSS v4 for styling
- ESLint configuration
- Build optimization with Turbopack

---

## Versioning

We use [Semantic Versioning](https://semver.org/):

- **MAJOR** version for incompatible changes
- **MINOR** version for backwards-compatible features
- **PATCH** version for backwards-compatible bug fixes

**Format:** `MAJOR.MINOR.PATCH` (e.g., 1.0.0)

---

## Release Process

1. Update version in `package.json`
2. Update this CHANGELOG
3. Create git tag: `git tag -a v1.0.0 -m "Version 1.0.0"`
4. Push tag: `git push origin v1.0.0`
5. Create GitHub release
6. Deploy to production

---

## Types of Changes

- **Added** - New features
- **Changed** - Changes in existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security improvements

---

## Contributing

Want to see your changes here? Check out our [Contributing Guide](CONTRIBUTING.md)!

---

<div align="center">

**Thank you to all contributors! 🎉**

[⬆ Back to Top](#changelog)

</div>
