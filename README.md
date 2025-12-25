# Modern Website - Sesame.com Inspired

A modern, minimalist website inspired by Sesame.com, featuring clean design, smooth animations, and interactive elements.

## Features

### Design
- **Clean, Minimalist Aesthetic**: Modern design with ample white space and elegant typography
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Subtle fade-in effects and smooth transitions throughout

### Sections

1. **Hero Section**
   - Compelling headline and subtitle
   - Call-to-action buttons
   - Gradient background

2. **Goals Section**
   - Numbered goal cards
   - Clean typography with descriptive content

3. **Features Section**
   - Grid layout with feature cards
   - Hover effects on cards
   - Icon-based design

4. **Interactive Demo**
   - Chat interface with message history
   - Text input with send functionality
   - Voice input support (Web Speech API)
   - Typing indicator animation
   - Auto-scrolling messages

5. **Team Section**
   - Team statistics with animations
   - Clean stats presentation

6. **Careers Section**
   - Call-to-action for job positions

7. **Newsletter Section**
   - Email subscription form
   - Dark background for contrast

8. **Footer**
   - Multiple columns with links
   - Social media links
   - Legal links

### Interactive Features

- **Mobile Menu**: Responsive hamburger menu for mobile devices
- **Smooth Scrolling**: Smooth navigation between sections
- **Chat Interface**: Interactive demo with simulated AI responses
- **Voice Input**: Speech recognition support (Chrome, Edge, Safari)
- **Newsletter Form**: Email subscription with validation
- **Scroll Effects**: Auto-hiding navbar on scroll down, visible on scroll up
- **Fade-in Animations**: Elements fade in as you scroll down the page

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **Vanilla JavaScript**: No frameworks needed - pure JavaScript for all interactions
- **Web Speech API**: For voice input functionality

## How to Use

1. **Open the website**: Simply open `index.html` in a modern web browser
2. **Navigate**: Use the navigation bar or scroll to explore sections
3. **Try the Demo**:
   - Type messages in the chat interface
   - Click the microphone button for voice input (supported browsers only)
4. **Subscribe**: Enter your email in the newsletter section
5. **Mobile**: The site is fully responsive - try it on different devices

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #1a1a1a;
    --secondary-color: #4a9d5f;
    --accent-color: #2ecc71;
    /* ... more variables */
}
```

### Content
- **Company Name**: Search and replace "YourCompany" in `index.html`
- **Text Content**: Edit the HTML directly in `index.html`
- **Chat Responses**: Modify the `responses` array in `script.js`

### Features
- **Add Sections**: Copy existing section structure and customize
- **Modify Layout**: Edit grid columns and responsive breakpoints in `styles.css`
- **Enhance Chat**: Integrate with a real AI API by modifying the chat functions in `script.js`

## Browser Compatibility

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Voice Input**: Chrome, Edge, Safari (requires Web Speech API support)
- **Mobile**: iOS Safari, Chrome Mobile, Samsung Internet

## Performance

- **Lightweight**: No external dependencies or frameworks
- **Fast Loading**: Minimal CSS and JavaScript
- **Optimized**: Efficient animations using CSS transforms
- **Smooth Scrolling**: Hardware-accelerated animations

## Future Enhancements

Consider adding:
- Real AI integration for the chat demo
- Backend for newsletter subscriptions
- Blog section with articles
- Image galleries for team and products
- Dark mode toggle
- Multi-language support
- Contact form with validation

## License

Free to use and modify for personal and commercial projects.

---

Built with ❤️ inspired by Sesame.com
