# Romantic Interactive Website - Customization Guide

This guide will help you personalize your romantic digital love letter with your own content.

## 🎵 Adding Background Music

### Option 1: Using a Local Audio File
1. Place your audio file in the `public` folder (create it if it doesn't exist)
2. In `src/app/App.tsx`, update the audio source:

```typescript
const audio = new Audio('/your-music-file.mp3');
```

### Option 2: Using an External URL
```typescript
const audio = new Audio('https://example.com/path-to-your-music.mp3');
```

**Recommended Music:** Look for romantic, ambient, cinematic instrumentals. The audio will loop automatically at 30% volume.

---

## 🎬 Adding Your Video

1. Place your video file in the `public` folder
2. In `src/app/components/VideoMemorySection.tsx`, find this line:

```tsx
<source src="/path-to-your-video.mp4" type="video/mp4" />
```

3. Replace with your video filename:

```tsx
<source src="/our-video.mp4" type="video/mp4" />
```

**Supported formats:** MP4, WebM, OGG

---

## 📖 Customizing Book Pages

Edit the content in `src/app/components/BookSection.tsx`.

### Adding New Pages

Find the `bookPages` array and add new entries:

```typescript
{
  id: 5,
  content: (
    <div className="space-y-6">
      <h2 className="font-romantic-title text-3xl text-[var(--romantic-burgundy)] mb-6">
        Your Custom Title
      </h2>
      <p className="font-romantic-body text-xl text-[var(--romantic-white-glow)] leading-relaxed">
        Your heartfelt message here...
      </p>
    </div>
  ),
}
```

### Editing Existing Pages

Simply modify the text within the `content` property of each page object.

---

## 🖼️ Adding Photos/Memories

### Method 1: Background Images on Pages

In `BookSection.tsx`, add to any page:

```tsx
<div 
  className="mb-6 rounded-2xl overflow-hidden"
  style={{
    boxShadow: '0 0 30px var(--glow-burgundy)',
  }}
>
  <img 
    src="/your-photo.jpg" 
    alt="Our memory" 
    className="w-full h-64 object-cover"
  />
</div>
```

### Method 2: Floating Memory Gallery

Create a new component or add to `FinalPage.tsx`:

```tsx
<div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
  <img src="/memory1.jpg" className="rounded-xl w-full h-48 object-cover" />
  <img src="/memory2.jpg" className="rounded-xl w-full h-48 object-cover" />
  <img src="/memory3.jpg" className="rounded-xl w-full h-48 object-cover" />
</div>
```

---

## ✏️ Customizing Quiz Questions

Edit `src/app/components/QuizSection.tsx`:

### Modifying Existing Questions

Find the `questions` array and update:

```typescript
{
  id: 1,
  question: "Your custom question?",
  correctAnswers: ["answer1", "answer2", "answer variation"],
  placeholder: "Type your answer..."
}
```

### Adding New Questions

Simply add a new object to the `questions` array following the same structure.

### Customizing Wrong Answer Messages

Update the `wrongAnswerMessages` array:

```typescript
const wrongAnswerMessages = [
  "Your custom teasing message 1",
  "Your custom teasing message 2",
  // Add more messages
];
```

---

## 🎨 Customizing Colors

Edit `src/styles/romantic.css`:

```css
:root {
  --romantic-black: #0a0a0a;          /* Main background */
  --romantic-burgundy: #8b0a1a;       /* Primary accent */
  --romantic-deep-burgundy: #5a0612;  /* Darker accent */
  --romantic-purple: #2d1b3d;         /* Secondary color */
  --romantic-deep-purple: #1a0f26;    /* Darker secondary */
  --romantic-silver: #c0c0c8;         /* Text/details */
  --romantic-white-glow: #f8f8ff;     /* Bright text */
  --romantic-gold: #d4af37;           /* Special accents */
}
```

---

## 💬 Editing Text Content

### Intro Screen

Edit `src/app/components/IntroScreen.tsx`:

```tsx
<h1 className="...">
  Your Custom Title Here
</h1>

<p className="...">
  Your custom subtitle or quote here.
</p>
```

### Final Page

Edit `src/app/components/FinalPage.tsx`:

```tsx
<h1>Your Closing Message</h1>

<p>Your heartfelt final words...</p>
```

---

## 🎭 Adding Interactive Elements

### Clickable Hidden Love Notes

Add to any component:

```tsx
<motion.div
  className="cursor-pointer"
  whileHover={{ scale: 1.1 }}
  onClick={() => alert("Secret message: I love you!")}
>
  <Star className="w-6 h-6 text-[var(--romantic-gold)]" />
</motion.div>
```

### Floating Hearts on Click

```tsx
const [hearts, setHearts] = useState([]);

const addHeart = (e) => {
  const newHeart = {
    id: Date.now(),
    x: e.clientX,
    y: e.clientY,
  };
  setHearts([...hearts, newHeart]);
  setTimeout(() => {
    setHearts(hearts => hearts.filter(h => h.id !== newHeart.id));
  }, 2000);
};

<div onClick={addHeart} className="size-full">
  {hearts.map(heart => (
    <motion.div
      key={heart.id}
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 0, y: -100 }}
      style={{ position: 'fixed', left: heart.x, top: heart.y }}
    >
      ♥
    </motion.div>
  ))}
</div>
```

---

## 📝 Editing Video Captions

In `src/app/components/VideoMemorySection.tsx`:

```typescript
const captions = [
  "Your first caption here",
  "Your second caption here",
  "Your third caption here",
];
```

---

## 🎯 Quick Personalization Checklist

- [ ] Add background music file
- [ ] Upload and link video
- [ ] Customize quiz questions and answers
- [ ] Edit book page content
- [ ] Add personal photos/memories
- [ ] Update intro screen title
- [ ] Personalize final page message
- [ ] Adjust colors to your preference
- [ ] Add any additional pages or sections
- [ ] Test on both mobile and desktop

---

## 🚀 Deployment Tips

### Recommended Platforms:
- **Vercel**: Easy deployment, free tier available
- **Netlify**: Simple drag-and-drop deployment
- **GitHub Pages**: Free hosting for static sites

### Before Deploying:
1. Test all interactions and animations
2. Ensure all media files are uploaded
3. Verify all links and file paths are correct
4. Test on multiple devices and browsers

---

## 💡 Creative Ideas

1. **Add a Photo Gallery Page**: Create a dedicated section showcasing your favorite moments together
2. **Secret Messages**: Hide clickable elements throughout that reveal special notes
3. **Custom Fonts**: Import handwritten fonts from Google Fonts for even more personalization
4. **Animated Timeline**: Create a visual timeline of your relationship milestones
5. **Music Toggle**: Add a button to mute/unmute background music
6. **Date Counter**: Display "Days Together" or "Days Since We Met"
7. **Interactive Constellation**: Create clickable stars that form your initials
8. **Polaroid Photos**: Style photos to look like scattered polaroids

---

## 🆘 Need Help?

If you encounter any issues:
1. Check the browser console for errors (F12)
2. Ensure all file paths are correct
3. Verify media files are in supported formats
4. Make sure all components are properly imported

---

Made with love 🤍

**Remember:** This is your digital love letter. Make it uniquely yours!
