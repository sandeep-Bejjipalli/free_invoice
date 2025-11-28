# Freelancer Invoice Generator

A beautiful, client-side invoice generator for freelancers. Create professional invoices instantly with a premium glassmorphism UI, real-time preview, template persistence, and PDF export—all running entirely in your browser.

![Invoice Generator](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![No Backend Required](https://img.shields.io/badge/backend-none-orange.svg)

## ✨ Features

### 🎨 Premium User Interface
- **Dark Glassmorphism Design**: Frosted glass cards with subtle borders and shadows inspired by Stripe Dashboard, Linear.app, and Notion
- **Clean Invoice Preview**: Professional white invoice layout that's print-ready
- **Smooth Animations**: Tasteful micro-interactions and transitions throughout
- **Fully Responsive**: Works beautifully on mobile, tablet, and desktop devices

### 💼 Invoice Management
- **Real-Time Preview**: See your invoice update instantly as you type
- **Complete Invoice Data**: Enter freelancer details, client information, invoice metadata, and line items
- **Automatic Calculations**: Subtotal, tax, and total amounts calculated automatically
- **Multiple Line Items**: Add unlimited services or products with description, quantity, and rate

### 💾 Template Persistence
- **Save Templates**: Store your invoice data in browser localStorage
- **Auto-Load**: Automatically loads your last saved template on page load
- **Reusable Information**: Save time by reusing common freelancer details

### 📄 PDF Export
- **One-Click Download**: Generate professional PDF invoices instantly
- **Preserved Styling**: PDF maintains the clean invoice layout and formatting
- **Smart Filenames**: PDFs are named using your invoice number (e.g., `invoice-INV-001.pdf`)

### 🔒 Privacy & Security
- **100% Client-Side**: No data ever leaves your browser
- **No Backend Required**: Works as static files—deploy anywhere
- **localStorage Only**: All data stays on your device

### ♿ Accessibility
- **Keyboard Navigation**: Full keyboard support with shortcuts (Ctrl/Cmd+S to save, Ctrl/Cmd+P for PDF)
- **Screen Reader Friendly**: Proper ARIA labels and semantic HTML
- **High Contrast**: Sufficient color contrast for readability

## 🚀 Quick Start

### Option 1: Open Locally
1. Download or clone this repository
2. Open `index.html` in your web browser
3. Start creating invoices!

### Option 2: Deploy to Static Hosting
Deploy to any static hosting service:

**GitHub Pages:**
```bash
# Push to GitHub and enable GitHub Pages in repository settings
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

**Netlify:**
```bash
# Drag and drop the project folder to Netlify
# Or use Netlify CLI
npm install -g netlify-cli
netlify deploy --prod
```

**Vercel:**
```bash
# Install Vercel CLI and deploy
npm install -g vercel
vercel --prod
```

**Any Web Server:**
Simply upload all files to your web server. No build process or server configuration required!

## 📖 Usage Guide

### Creating Your First Invoice

1. **Enter Your Details** (From Section)
   - Add your name or business name
   - Enter your email address
   - Add your business address

2. **Enter Client Details** (To Section)
   - Add client name or company
   - Enter client email
   - Add client address

3. **Set Invoice Metadata**
   - Enter an invoice number (e.g., INV-001)
   - Select the invoice date
   - Set tax percentage if applicable

4. **Add Line Items**
   - Click "Add Item" to create a new line item
   - Enter description (e.g., "Web Design Services")
   - Enter quantity (e.g., 40 for 40 hours)
   - Enter rate (e.g., 75.00 for $75/hour)
   - The amount is calculated automatically
   - Add more items as needed

5. **Review & Save**
   - Check the real-time preview on the right
   - Click "Save Template" to store your data
   - Click "Download PDF" to export your invoice

### Keyboard Shortcuts

- **Ctrl/Cmd + S**: Save template
- **Ctrl/Cmd + P**: Download PDF

### Tips & Best Practices

- **Save Early, Save Often**: Use the "Save Template" button to preserve your work
- **Reuse Templates**: Your saved template loads automatically, making it easy to create similar invoices
- **Professional Formatting**: All monetary values are automatically formatted to two decimal places
- **Mobile Friendly**: Create invoices on the go—the interface adapts to your screen size

## 🛠️ Technology Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **Vanilla JavaScript**: No frameworks—just clean, efficient ES6+ code
- **html2pdf.js**: Client-side PDF generation
- **Inter Font**: Professional typography from Google Fonts

## 🧪 Testing

The application includes comprehensive test coverage:

```bash
# Install dependencies
npm install

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Test Coverage
- **Property-Based Tests**: Verify universal correctness properties across all inputs
- **Unit Tests**: Test specific functionality and edge cases
- **Test Framework**: Vitest with fast-check for property-based testing

## 📁 Project Structure

```
freelancer-invoice-generator/
├── index.html              # Main HTML structure
├── styles.css              # All styling and animations
├── app.js                  # Application logic
├── package.json            # Dependencies and scripts
├── vitest.config.js        # Test configuration
├── tests/
│   ├── property/           # Property-based tests
│   │   ├── calculations.test.js
│   │   ├── client-side.test.js
│   │   ├── data-reflection.test.js
│   │   ├── line-items.test.js
│   │   └── persistence.test.js
│   └── unit/               # Unit tests
│       ├── calculations.test.js
│       ├── pdf-generation.test.js
│       └── storage.test.js
└── .kiro/                  # Kiro development artifacts
    └── specs/              # Feature specifications
```

## 🌐 Browser Compatibility

**Minimum Browser Versions:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Required Features:**
- CSS Grid & Flexbox
- CSS Custom Properties
- localStorage API
- ES6+ JavaScript
- Backdrop filter (for glassmorphism effect)

**Graceful Degradation:**
- If backdrop-filter is not supported, solid backgrounds are used
- If localStorage is unavailable, the app continues in session-only mode
- If html2pdf.js fails to load, PDF functionality is disabled with a clear message

## 🤝 Contributing

Contributions are welcome! This project was built with clean, modular code to make it easy to extend.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Code Style

- Use semantic HTML elements
- Follow existing CSS naming conventions
- Write modular, single-responsibility functions
- Add comments for complex logic
- Ensure accessibility compliance

## 📝 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2024 Freelancer Invoice Generator

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- Design inspiration from [Stripe Dashboard](https://stripe.com), [Linear.app](https://linear.app), and [Notion](https://notion.so)
- [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) for client-side PDF generation
- [Inter Font](https://rsms.me/inter/) by Rasmus Andersson
- Built with [Kiro](https://kiro.ai) - AI-powered development assistant

## 📞 Support

If you encounter any issues or have questions:

1. Check the browser console for error messages
2. Ensure you're using a supported browser version
3. Try clearing localStorage and refreshing the page
4. Open an issue on GitHub with details about your problem

## 🎯 Roadmap

Future enhancements under consideration:

- [ ] Multiple currency support
- [ ] Custom branding (logo upload, color themes)
- [ ] Payment terms and notes section
- [ ] Multiple invoice templates
- [ ] Export to other formats (CSV, JSON)
- [ ] Invoice history and management
- [ ] Dark mode for invoice preview
- [ ] Multi-language support

---

**Made with ❤️ for freelancers everywhere**

*No servers. No databases. No complexity. Just beautiful invoices.*
