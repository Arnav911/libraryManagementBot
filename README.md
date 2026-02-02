# Library Management Bot - Frontend

A minimalist, modern frontend for searching and discovering books in the library management system.

## Features

- 🔍 **Real-time Search** - Instant search with debouncing
- 📚 **Book Results** - Display top k results with book details
- 🎨 **Minimalist Design** - Clean, modern UI with smooth animations
- ⌨️ **Keyboard Shortcuts** - Press `Ctrl + /` to focus search
- 📱 **Responsive** - Works seamlessly on desktop, tablet, and mobile
- 🔄 **Bot Integration** - Integrates with your library management bot API

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the API URL in `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Running the Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

## API Integration

The frontend expects your bot API to have an endpoint:

```
GET /api/search?query=<search_query>&topK=<number>
```

### Expected Response Format

```json
{
  "results": [
    {
      "id": "1",
      "title": "Book Title",
      "author": "Author Name",
      "isbn": "978-0123456789",
      "year": 2024,
      "description": "Book description",
      "availability": true,
      "copies": 3
    }
  ]
}
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── SearchBar.js       # Search input component
│   │   ├── ResultsList.js     # Results display component
│   │   └── BookCard.js        # Individual book card component
│   ├── services/
│   │   └── botService.js      # API communication service
│   ├── styles/
│   │   ├── index.css          # Global styles
│   │   ├── App.css            # App component styles
│   │   ├── SearchBar.css      # Search bar styles
│   │   ├── ResultsList.css    # Results list styles
│   │   └── BookCard.css       # Book card styles
│   ├── App.js                 # Main app component
│   └── index.js               # React entry point
├── public/
│   └── index.html             # HTML template
├── package.json               # Dependencies
├── .env.example               # Environment variables template
└── README.md                  # This file
```

## Customization

### Styling

All colors and styles can be customized in `src/styles/index.css` by modifying the CSS variables:

```css
:root {
  --primary-color: #1a1a1a;
  --accent-color: #4f46e5;
  /* ... other variables */
}
```

### Search Parameters

To change the number of results returned, modify the `topK` parameter in `App.js`:

```javascript
const data = await searchBooks(query, 20); // Return top 20 results
```

### Mock Data

During development, if your API is not available, the app uses mock data. To disable mock data, remove the fallback in `botService.js`.

## Building for Production

```bash
npm run build
```

Creates an optimized production build in the `build/` directory.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Debounced search (300ms delay)
- Responsive images
- Optimized animations
- Minimal dependencies

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is part of the Library Management Bot system.
