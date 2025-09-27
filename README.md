# Gaming Calendar Upload App

A React application for adding gaming events to a Supabase database. This app allows users to create events with titles, dates, descriptions, images, and categories.

## Features

- ✅ Add events with title, start/end times, and location
- ✅ Rich event descriptions with text and links
- ✅ Image upload with drag & drop support and file validation
- ✅ Dynamic category selection from database
- ✅ Responsive design with modern UI
- ✅ Real-time form validation
- ✅ Success/error messaging

## Prerequisites

- Node.js (v16 or higher)
- A Supabase project with the provided schema

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to your project's SQL Editor
3. Run the SQL commands from `schema.sql` to create the database tables
4. Go to Storage and create a new bucket called `event-images` (make it public for signed URLs)
5. Go to Settings > API to get your project URL and service key

### 3. Configure Environment Variables

1. Copy `env.example` to `.env`:
   ```bash
   cp env.example .env
   ```

2. Update `.env` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url_here
   VITE_SUPABASE_SERVICE_KEY=your_supabase_service_key_here
   ```

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Database Schema

The app uses the following tables:

- **categories**: Pre-defined gaming categories with colors
- **events**: Main events table with title, times, location, and references
- **event_descriptions**: Rich descriptions with text, links, and images

## Usage

1. **Add Event Title**: Enter a descriptive title for your gaming event
2. **Set Date & Time**: Choose start and end times using the date picker
3. **Add Location**: Optional location for the event
4. **Select Category**: Choose from pre-loaded gaming categories
5. **Add Description**: Optional rich text description
6. **Add Link**: Optional URL related to the event
7. **Upload Image**: Drag & drop or click to upload an image
8. **Submit**: Click "Create Event" to save to the database

## Project Structure

```
src/
├── components/
│   └── EventForm.jsx      # Main form component
├── lib/
│   └── supabase.js        # Supabase client configuration
├── App.jsx                # Main app component
├── main.jsx              # React entry point
└── index.css             # Global styles
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Supabase** - Backend as a Service
- **React DatePicker** - Date/time selection
- **CSS3** - Styling with modern features

## Troubleshooting

### Common Issues

1. **"Missing Supabase environment variables"**
   - Make sure your `.env` file exists and has the correct values
   - Restart the dev server after adding environment variables

2. **Image upload fails**
   - Ensure the `event-images` bucket exists in Supabase Storage
   - Check that the bucket is set to public for signed URLs
   - Verify file size is under 10MB and file type is an image

3. **Categories not loading**
   - Verify the `categories` table was created successfully
   - Check the browser console for any API errors

### Getting Help

If you encounter issues:
1. Check the browser console for error messages
2. Verify your Supabase configuration
3. Ensure all database tables were created correctly
