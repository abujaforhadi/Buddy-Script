# Buddy Script

BuddyScript is a social feed application developed as part of the Full Stack Developer assessment task.

This repository contains the frontend application built with Next.js. The application follows the provided BuddyScript HTML/CSS design and integrates with a REST API for authentication and social feed functionality.

## Live Demo

- Live URL: `https://buddy-script26.vercel.app`
- Backend API: `https://buddy-script-server2026.vercel.app`

## Features

### Authentication

- User registration
- User login
- JWT-based authentication
- Protected feed page
- Persistent user session
- Secure logout

### Feed

- View public posts from all users
- View own private posts
- Newest posts displayed first
- Create text posts
- Upload post images
- Public and private post visibility
- Like and unlike posts
- Display post like count
- View users who liked a post

### Comments and Replies

- Create comments
- Reply to comments
- Like and unlike comments
- Like and unlike replies
- Display comment and reply like states
- View users who liked comments and replies

### UI and UX

- Responsive layout
- Light and dark mode
- BuddyScript design implementation
- Image preview before posting
- Loading and error states
- Search interface
- Reusable React components

## Tech Stack

- Next.js
- React.js
- JavaScript
- Redux Toolkit
- React Redux
- Tailwind CSS
- next-themes
- Lucide React
- REST API

## State Management

Redux Toolkit is used for global application state management.

The Redux store manages:

- Authentication state
- Logged-in user
- Posts
- Post creation
- Like and unlike states
- Loading states
- API errors

Example project structure:

```text
src/
├── app/
│   ├── feed/
│   │   └── page.js
│   ├── login/
│   │   └── page.js
│   ├── registration/
│   │   └── page.js
│   ├── layout.js
│   ├── StoreProvider.jsx
│   └── ThemeProvider.jsx
│
├── components/
│   ├── CenterCard.jsx
│   ├── EventCard.jsx
│   ├── Events.jsx
│   ├── FriendListCard.jsx
│   ├── LeftSide.jsx
│   ├── Navbar.jsx
│   ├── PersonCard.jsx
│   ├── PostCard.jsx
│   ├── PostMenuItem.jsx
│   ├── RightSide.jsx
│   ├── StoryCard.jsx
│   └── ThemeToggle.jsx
│
├── config/
│   └── api.js
│
└── redux/
    ├── store.js
    └── features/
        ├── auth/
        │   └── authSlice.js
        └── post/
            └── postSlice.js
```

## Environment Variables

Create a `.env.local` file in the root directory.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

For production:

```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com/api/v1
```

## Installation

Clone the repository:

```bash
git clone https://github.com/abujaforhadi/Buddy-Script.git
```

Navigate to the project directory:

```bash
cd buddy-script-frontend
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```bash
touch .env.local
```

Add:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

Start the development server:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Authentication Flow

After successful registration or login, the API returns an access token and user information.

The application stores the authentication information and initializes the Redux authentication state.

Protected pages verify authentication before loading private application content.

The access token is included in authenticated API requests using the Bearer authentication scheme.

## Post Visibility

BuddyScript supports two post visibility levels.

### Public

Public posts are visible to all authenticated users.

### Private

Private posts are visible only to the post author.

The backend is responsible for enforcing post visibility rules.

## Dark Mode

Dark and light themes are implemented using `next-themes` and Tailwind CSS class-based dark mode.

The selected theme is persisted between browser sessions.

## Performance Considerations

- Next.js Image component for image optimization
- Reusable UI components
- Redux Toolkit for predictable state updates
- API-driven feed data
- Minimal unnecessary component state
- Optimized feed rendering using unique post IDs
- Server-side post sorting and visibility filtering

## Security Considerations

- Protected feed route
- JWT authentication
- Authorization headers for protected API requests
- Backend-controlled authorization
- Backend-controlled private post visibility
- No database credentials exposed to the frontend
- Environment-based API configuration

## Assessment Requirements Covered

- React.js or Next.js frontend
- Registration
- Login
- Protected feed
- Text and image posts
- Newest posts first
- Like and unlike
- Comments
- Replies
- Comment and reply likes
- Like user lists
- Public posts
- Private posts
- Responsive BuddyScript design

## Author

**Md. Abu Jafor**

Full Stack Developer

- Portfolio: `https://jafor.me`
- GitHub: `https://github.com/abujaforhadi`
- Email: `abujaforhadi@gmail.com`

## License

This project was developed for a Full Stack Developer technical assessment.