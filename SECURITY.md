# 🔒 Security Policy

## Supported Versions

We release patches for security vulnerabilities. Here are the versions currently supported with security updates:

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | ✅ Supported       |
| < 1.0   | ❌ Not Supported   |

---

## 🛡️ Security Considerations

This project is a **client-side only** application with the following security characteristics:

### Data Storage
- ✅ All data stored locally in browser localStorage
- ✅ No data transmitted to external servers
- ✅ No backend or database connections
- ⚠️ Data accessible by any script running on the same origin

### Known Limitations
- ❌ No encryption of stored data
- ❌ No authentication or authorization
- ❌ No cross-device synchronization
- ⚠️ Vulnerable to XSS attacks if site is compromised

---

## 🐛 Reporting a Vulnerability

We take security vulnerabilities seriously. If you discover a security issue, please report it responsibly.

### How to Report

1. **DO NOT** create a public GitHub issue
2. **Email us directly** at: **[Your Email Address]**
3. Include as much information as possible:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

### What to Expect

- **Acknowledgment:** Within 48 hours
- **Status Update:** Within 1 week
- **Resolution Timeline:** Depends on severity
  - Critical: 24-48 hours
  - High: 1 week
  - Medium: 2 weeks
  - Low: 1 month

### Process

1. **Submit Report:** Send detailed email
2. **Confirmation:** We'll acknowledge receipt
3. **Assessment:** We evaluate the issue
4. **Fix Development:** We work on a patch
5. **Release:** We publish a fix and credit you (if desired)
6. **Disclosure:** Coordinated public disclosure (optional)

---

## 🏆 Security Best Practices for Contributors

When contributing, please follow these security guidelines:

### Code Security

- ✅ Validate all user inputs
- ✅ Use TypeScript for type safety
- ✅ Avoid `eval()` and similar functions
- ✅ Sanitize any HTML content
- ✅ Use HTTPS for any external requests
- ✅ Keep dependencies updated

### What to Avoid

- ❌ Don't introduce external API calls without discussion
- ❌ Don't store sensitive data
- ❌ Don't add analytics tracking without approval
- ❌ Don't use `dangerouslySetInnerHTML` without sanitization
- ❌ Don't log sensitive information to console

---

## 📦 Dependency Management

We monitor dependencies for security vulnerabilities:

### Automated Scanning
- GitHub Dependabot enabled
- Automatic PRs for vulnerable dependencies

### Manual Review
- Regular audit of `package.json`
- Update dependencies quarterly
- Review changelogs for breaking changes

### Reporting Dependency Issues
If you notice a vulnerable dependency:

1. Check if Dependabot has already created a PR
2. If not, create an issue with details
3. Include CVE reference if available

---

## 🌐 Browser Security

Since this is a client-side application, browser security is important:

### Recommended Browsers
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Security Headers (for deployment)
When deploying, consider these headers:

```
Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

---

## 📝 Security Changelog

### Version 1.0.0
- Initial security review
- LocalStorage-only data storage confirmed
- No external dependencies with known vulnerabilities

---

## 🙏 Acknowledgments

We thank the following for their security contributions:

- Security researchers who report vulnerabilities responsibly
- Contributors who follow security best practices
- Community members who help spread awareness

---

## 📞 Contact

For security-related questions:

- **Email:** [Your Email Address]
- **Response Time:** Within 48 hours

---

<div align="center">

**Thank you for helping keep this project secure! 🔐**

[⬆ Back to Top](#security-policy)

</div>
