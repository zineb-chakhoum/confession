# 🤍 Romantic Interactive Digital Love Letter

A deeply personal, cinematic, and mysterious interactive website that unfolds like a secret love letter. Built with React, TypeScript, Tailwind CSS, and Motion (Framer Motion).

---

## ✨ Features

### 🎭 Interactive Journey
- **Animated Intro Screen**: Beautiful opening with floating particles and glowing text
- **Romantic Quiz**: 5 intimate questions that unlock the experience
- **Cinematic Unlock Sequence**: Magical transition when quiz is completed
- **Digital Book**: Page-turning confession with heartfelt messages
- **Video Memory Section**: Showcase your special moments together
- **Hidden Love Notes**: Clickable stars scattered throughout revealing secret messages
- **Grand Finale**: Emotional closing with floating hearts and sparkles

### 🎨 Design Elements
- Dark mysterious romantic theme (black, burgundy, purple, silver, gold)
- Floating particles, stars, and animated effects throughout
- Elegant typography with multiple romantic fonts
- Smooth page transitions and animations
- Responsive design for desktop and mobile
- Custom particle background with twinkling stars
- Glass morphism effects

### 🎵 Interactive Features
- Background music support with volume control
- Music toggle button
- Page turning animations
- Hover effects and interactions
- Progress tracking throughout the experience
- Hidden interactive elements to discover

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher recommended)
- pnpm (or npm/yarn)

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Start the development server:
```bash
pnpm dev
```

The site will be available at the preview URL shown in your terminal.

---

## 📁 Project Structure

```
code/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── ParticleBackground.tsx    # Floating particles and stars
│   │   │   ├── IntroScreen.tsx           # Opening screen
│   │   │   ├── QuizSection.tsx           # Romantic quiz
│   │   │   ├── UnlockSequence.tsx        # Unlock animation
│   │   │   ├── BookSection.tsx           # Digital book pages
│   │   │   ├── VideoMemorySection.tsx    # Video showcase
│   │   │   ├── FinalPage.tsx             # Closing message
│   │   │   ├── HiddenLoveNotes.tsx       # Clickable stars
│   │   │   └── MusicControl.tsx          # Music toggle
│   │   └── App.tsx                       # Main application
│   └── styles/
│       ├── romantic.css                  # Romantic theme styles
│       └── ...other styles
├── public/                               # Place media files here
├── CUSTOMIZATION_GUIDE.md               # Detailed customization instructions
└── README.md                            # This file
```

---

## 🎨 Customization

### Quick Customization Checklist

1. **Add Background Music**:
   - Place your audio file in the `public` folder
   - Update audio source in `src/app/App.tsx`

2. **Add Your Video**:
   - Place video in `public` folder
   - Update video source in `src/app/components/VideoMemorySection.tsx`

3. **Customize Quiz Questions**:
   - Edit questions array in `src/app/components/QuizSection.tsx`

4. **Edit Book Content**:
   - Modify `bookPages` array in `src/app/components/BookSection.tsx`
   - Add or remove pages as needed

5. **Personalize Love Notes**:
   - Edit `loveNotes` array in `src/app/components/HiddenLoveNotes.tsx`

6. **Update Colors**:
   - Modify CSS variables in `src/styles/romantic.css`

7. **Change Text**:
   - Update titles, messages, and captions in component files

📖 **For detailed customization instructions, see [CUSTOMIZATION_GUIDE.md](./CUSTOMIZATION_GUIDE.md)**

---

## 🎯 How It Works

### User Journey

1. **Intro Screen**: 
   - Beautiful animated landing with title and "Begin" button
   - Sets the romantic, mysterious mood

2. **Quiz Section**:
   - 5 intimate questions to unlock the memories
   - Wrong answers show teasing messages
   - Progress tracked with glowing indicators
   - Each correct answer unlocks a key fragment

3. **Unlock Sequence**:
   - Cinematic animation when all questions are answered
   - Book appears with magical effects

4. **Book Section**:
   - Multiple pages of heartfelt confessions
   - Page-turning animations
   - Hidden love notes appear as clickable stars

5. **Video Memory**:
   - Special section for your video together
   - Romantic captions and effects
   - Vintage frame styling

6. **Final Page**:
   - Emotional closing message
   - "Forever yours" with floating hearts
   - Celebration of the journey

---

## 🎵 Adding Your Music

### Step 1: Prepare Your Audio
- Choose a romantic, ambient, instrumental track
- Supported formats: MP3, WAV, OGG
- Recommended: soft, cinematic, emotional music

### Step 2: Add to Project
1. Create a `public` folder if it doesn't exist
2. Place your music file there (e.g., `romantic-music.mp3`)

### Step 3: Update Code
In `src/app/App.tsx`, find this line:
```typescript
const audio = new Audio();
```

Change it to:
```typescript
const audio = new Audio('/romantic-music.mp3');
```

---

## 🎬 Adding Your Video

### Step 1: Prepare Your Video
- Supported formats: MP4 (recommended), WebM, OGG
- Optimal size: Under 50MB for web performance
- Resolution: 1080p or 720p

### Step 2: Add to Project
1. Place video in the `public` folder (e.g., `our-video.mp4`)

### Step 3: Update Code
In `src/app/components/VideoMemorySection.tsx`, find:
```tsx
<source src="/path-to-your-video.mp4" type="video/mp4" />
```

Change to:
```tsx
<source src="/our-video.mp4" type="video/mp4" />
```

---

## 📱 Responsive Design

The website is fully responsive and works beautifully on:
- Desktop browsers (1920px and above)
- Tablets (768px - 1024px)
- Mobile phones (320px - 767px)

All animations and interactions are optimized for touch and mouse input.

---

## 🎨 Color Scheme

The romantic color palette includes:
- **Black**: `#0a0a0a` - Main background
- **Burgundy**: `#8b0a1a` - Primary accent
- **Deep Burgundy**: `#5a0612` - Darker variant
- **Purple**: `#2d1b3d` - Secondary color
- **Deep Purple**: `#1a0f26` - Background blend
- **Silver**: `#c0c0c8` - Text and details
- **White Glow**: `#f8f8ff` - Bright highlights
- **Gold**: `#d4af37` - Special accents

All colors can be customized in `src/styles/romantic.css`.

---

## 🌟 Special Features

### Hidden Love Notes
- 6 clickable stars scattered throughout the experience
- Each reveals a special message when clicked
- Progress tracked (discovered notes glow gold)
- Available during Book, Video, and Final sections

### Particle Effects
- Canvas-based twinkling stars
- Floating hearts, sparkles, and decorative elements
- Fog/mist effects with slow drift animation
- All particles animate smoothly

### Music Control
- Toggle button appears after intro
- Plays/pauses background music
- Visual feedback for current state
- Non-intrusive placement

---

## 🔧 Technical Stack

- **React** 18.3.1 - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** v4 - Styling
- **Motion** (Framer Motion) - Animations
- **Lucide React** - Icons
- **Vite** - Build tool

---

## 📦 Deployment

### Recommended Platforms:

1. **Vercel** (Recommended)
   - Automatic deployments
   - Free tier available
   - Excellent performance

2. **Netlify**
   - Simple drag-and-drop
   - Free hosting
   - Easy setup

3. **GitHub Pages**
   - Free for public repos
   - Simple configuration

### Before Deploying:
- [ ] Add all media files (music, video, photos)
- [ ] Test on multiple devices
- [ ] Verify all customizations
- [ ] Check browser compatibility
- [ ] Optimize media file sizes

---

## 💡 Tips for Best Experience

1. **Choose the Right Music**: Soft, romantic instrumentals work best
2. **Keep Video Short**: 1-3 minutes is ideal for web
3. **Personalize Everything**: Change quiz questions to your unique relationship
4. **Test Thoroughly**: Try on phone and desktop before sharing
5. **Add Photos**: Customize with your favorite memories
6. **Write from the Heart**: Make the book pages truly personal

---

## 🆘 Troubleshooting

### Music Not Playing
- Browser may block autoplay - user needs to interact first
- Check file path is correct
- Verify audio file format is supported

### Video Not Showing
- Ensure video is in MP4 format
- Check file size (should be under 100MB)
- Verify file path matches code

### Animations Laggy
- Reduce number of particles
- Optimize media file sizes
- Check browser hardware acceleration

### Quiz Not Accepting Answers
- Answers are case-insensitive
- Check for typos in answer variations
- Ensure trimming is working (spaces removed)

---

## 🎁 Extending the Experience

### Ideas for Additional Features:
- Photo gallery section
- Timeline of relationship milestones
- Custom constellation with your initials
- Interactive memory map
- Counter for days together
- Polaroid-style photo grid
- Handwritten font for personal notes
- Audio messages playback
- Surprise countdown timer

See `CUSTOMIZATION_GUIDE.md` for implementation examples.

---

## ❤️ Made With Love

This is more than a website — it's a digital love letter, a secret world, a celebration of staying when leaving was easier.

May it capture what words alone cannot express.

---

## 📝 License

This project is created for personal use. Feel free to customize it for your own romantic purposes.

---

**Remember:** The most important customization is making it uniquely yours. Don't be afraid to change anything and everything to match your story.

🤍 *Forever yours*
