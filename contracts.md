# Yoni Garden - Full Stack Contracts & Architecture

## API Contracts

### Authentication & User Management
- `POST /api/auth/register` - User registration with email verification
- `POST /api/auth/login` - User login with JWT tokens
- `POST /api/auth/logout` - Logout and token invalidation
- `GET /api/auth/profile` - Get current user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/upload-avatar` - Upload profile picture

### Subscription Management
- `POST /api/subscriptions/create` - Create $10/month subscription
- `GET /api/subscriptions/status` - Get subscription status
- `POST /api/subscriptions/cancel` - Cancel subscription
- `POST /api/subscriptions/webhook` - Payment webhook handler

### Social Features
- `GET /api/feed` - Get user feed/wall posts
- `POST /api/posts` - Create new post with optional images
- `GET /api/posts/:id` - Get specific post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like/unlike post
- `POST /api/posts/:id/comment` - Add comment to post

### Community System
- `GET /api/community/members` - Get community members
- `POST /api/community/add` - Add user to community
- `DELETE /api/community/remove` - Remove from community
- `GET /api/community/requests` - Get community requests

### Forum System
- `GET /api/forum/categories` - Get forum categories
- `GET /api/forum/topics` - Get topics in category
- `POST /api/forum/topics` - Create new topic
- `GET /api/forum/posts/:topicId` - Get posts in topic
- `POST /api/forum/posts` - Create forum post
- `PUT /api/forum/posts/:id` - Edit forum post
- `DELETE /api/forum/posts/:id` - Delete forum post

### Admin Panel
- `GET /api/admin/pages` - Get all site pages
- `POST /api/admin/pages` - Create new page
- `PUT /api/admin/pages/:id` - Update page
- `DELETE /api/admin/pages/:id` - Delete page
- `GET /api/admin/users` - Get all users (admin only)
- `PUT /api/admin/users/:id/status` - Update user status

### Blog System
- `GET /api/blog/posts` - Get blog posts
- `POST /api/blog/posts` - Create blog post (admin only)
- `GET /api/blog/posts/:slug` - Get specific blog post
- `PUT /api/blog/posts/:id` - Update blog post
- `DELETE /api/blog/posts/:id` - Delete blog post

### Moon Cycle & Wellness (Enhanced)
- `GET /api/moon/current` - Get current moon phase
- `GET /api/moon/calendar` - Get moon calendar
- `POST /api/tracking/water` - Log water intake
- `GET /api/tracking/water` - Get water tracking data
- `POST /api/tracking/cycle` - Log menstrual cycle data
- `GET /api/tracking/cycle` - Get cycle tracking data

## Database Models

### User
```javascript
{
  id: ObjectId,
  email: String (unique),
  username: String (unique),
  password: String (hashed),
  avatar: String (URL),
  bio: String,
  isAdmin: Boolean,
  subscriptionStatus: Enum ['active', 'inactive', 'trial'],
  subscriptionId: String,
  communityMembers: [ObjectId],
  preferences: {
    theme: Enum ['light', 'dark'],
    notifications: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Post (Wall/Feed)
```javascript
{
  id: ObjectId,
  userId: ObjectId,
  content: String,
  images: [String], // URLs
  likes: [ObjectId], // User IDs
  comments: [{
    userId: ObjectId,
    content: String,
    createdAt: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### ForumTopic
```javascript
{
  id: ObjectId,
  title: String,
  category: String,
  authorId: ObjectId,
  isPinned: Boolean,
  isLocked: Boolean,
  views: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### ForumPost
```javascript
{
  id: ObjectId,
  topicId: ObjectId,
  authorId: ObjectId,
  content: String,
  likes: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### BlogPost
```javascript
{
  id: ObjectId,
  title: String,
  slug: String,
  content: String,
  authorId: ObjectId,
  category: String,
  featured: Boolean,
  publishedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### SitePage
```javascript
{
  id: ObjectId,
  title: String,
  slug: String,
  content: String,
  isPublished: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Frontend Integration Plan

### Mock Data Replacement
1. Replace `mockMoonPhases` with API calls to `/api/moon/current` and `/api/moon/calendar`
2. Replace `mockDailyGuidance` with dynamic content from `/api/content/daily`
3. Replace `mockVeganRecipes` with `/api/recipes`
4. Replace localStorage water tracking with `/api/tracking/water`

### New Components to Create
1. `AuthProvider` - Context for authentication state
2. `ProfilePage` - User profile with avatar upload
3. `CommunityWall` - Social feed component
4. `ForumComponent` - Forum discussion interface
5. `AdminPanel` - Admin dashboard
6. `BlogSection` - Blog reading interface
7. `SubscriptionManager` - Payment and subscription handling
8. `ThemeProvider` - Dark/light mode context

### Payment Integration
- Integrate Stripe for $10/month subscriptions
- Add subscription gates for premium features
- Handle payment webhooks and subscription status

## Implementation Phases

### Phase 1: Backend Foundation
- User authentication & JWT
- Database models & basic CRUD
- File upload for avatars
- Basic API structure

### Phase 2: Social Features
- Wall/feed system
- Community management
- Forum basic structure
- Image uploads for posts

### Phase 3: Premium Features
- Stripe payment integration
- Subscription management
- Admin panel
- Blog system

### Phase 4: Frontend Integration
- Replace mock data with API calls
- Add authentication flows
- Implement social components
- Theme system

### Phase 5: Advanced Features
- Real-time notifications
- Advanced forum features
- Content moderation
- Analytics dashboard

## New App Name Suggestions
- **Luna Sisterhood**
- **Sacred Moon Circle**
- **Divine Feminine Hub**
- **Goddess Garden**
- **Lunar Sisters**
- **Sacred Cycles Community**
- **Moonlight Sisterhood**