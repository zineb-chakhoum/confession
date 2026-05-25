# 📁 Media Files Organization Guide

This guide shows you exactly where to place your music, video, and photos.

## 📂 Folder Structure

Create a `public` folder in the root of your project (if it doesn't exist):

```
code/
├── public/                    👈 Create this folder
│   ├── music/
│   │   └── romantic-background.mp3
│   ├── videos/
│   │   └── our-video.mp4
│   └── images/
│       ├── memory1.jpg
│       ├── memory2.jpg
│       └── memory3.jpg
├── src/
└── ...
```

## 🎵 Background Music

### Where to Place
```
public/music/romantic-background.mp3
```

### How to Link
In `src/app/App.tsx`, line 21:
```typescript
const audio = new Audio('/music/romantic-background.mp3');
```

### Recommendations
- **Format**: MP3 (best compatibility)
- **Length**: 2-5 minutes (it will loop)
- **Type**: Instrumental, ambient, romantic, cinematic
- **Volume**: Will play at 30% (adjustable in code)

### Music Sources (Free & Legal)
- YouTube Audio Library
- Free Music Archive
- Incompetech
- Bensound
- Pixabay Music

---

## 🎬 Video File

### Where to Place
```
public/videos/our-video.mp4
```

### How to Link
In `src/app/components/VideoMemorySection.tsx`, line 83:
```tsx
<source src="/videos/our-video.mp4" type="video/mp4" />
```

### Recommendations
- **Format**: MP4 (H.264 codec)
- **Resolution**: 1080p or 720p
- **Length**: 1-3 minutes ideal
- **Size**: Under 50MB for smooth web playback
- **Aspect Ratio**: 16:9 recommended

### Video Optimization
Use free tools to compress:
- HandBrake
- CloudConvert
- Online-Convert.com

---

## 🖼️ Images/Photos

### Where to Place
```
public/images/
├── memory1.jpg
├── memory2.jpg
├── memory3.jpg
└── ...
```

### How to Add to Book Pages

Edit `src/app/components/BookSection.tsx` and add to any page:

```tsx
<div className="mb-6 rounded-2xl overflow-hidden">
  <img 
    src="/images/memory1.jpg" 
    alt="Our beautiful memory" 
    className="w-full h-64 object-cover"
    style={{
      boxShadow: '0 0 30px var(--glow-burgundy)',
    }}
  />
</div>
```

### Recommendations
- **Format**: JPG or PNG
- **Size**: Optimize to under 500KB each
- **Resolution**: 1920px width max
- **Aspect Ratio**: 16:9 or 4:3 works well

---

## 🎨 Custom Fonts (Optional)

If you want to use a special handwritten or romantic font:

### 1. Download Font Files
Place in `public/fonts/`:
```
public/fonts/
└── HandwrittenFont.woff2
```

### 2. Update romantic.css
In `src/styles/romantic.css`, add at the top:

```css
@font-face {
  font-family: 'MyHandwritten';
  src: url('/fonts/HandwrittenFont.woff2') format('woff2');
  font-weight: normal;
  font-style: normal;
}

.font-handwritten {
  font-family: 'MyHandwritten', cursive;
}
```

### 3. Use in Components
```tsx
<p className="font-handwritten text-2xl">
  Your handwritten message here
</p>
```

---

## 🔊 Additional Audio Files (Optional)

### For Sound Effects
```
public/sounds/
├── page-turn.mp3
├── unlock.mp3
└── success.mp3
```

### How to Play
In any component:
```typescript
const playSound = (soundPath: string) => {
  const audio = new Audio(soundPath);
  audio.volume = 0.5;
  audio.play();
};

// Usage
playSound('/sounds/page-turn.mp3');
```

---

## 📦 Complete Example Structure

```
code/
├── public/
│   ├── music/
│   │   └── romantic-background.mp3     (Your background music)
│   ├── videos/
│   │   └── our-video.mp4              (Your special video)
│   ├── images/
│   │   ├── us-together.jpg            (Photo 1)
│   │   ├── our-date.jpg               (Photo 2)
│   │   ├── favorite-moment.jpg        (Photo 3)
│   │   └── special-memory.jpg         (Photo 4)
│   ├── fonts/                         (Optional)
│   │   └── special-font.woff2
│   └── sounds/                        (Optional)
│       ├── page-turn.mp3
│       └── unlock.mp3
│
├── src/
│   ├── app/
│   │   ├── components/
│   │   └── App.tsx
│   └── styles/
│
├── CUSTOMIZATION_GUIDE.md
├── MEDIA_FILES_GUIDE.md              (This file)
└── README.md
```

---

## ⚡ Quick Setup Steps

### 1. Create Public Folder
```bash
mkdir public
mkdir public/music
mkdir public/videos
mkdir public/images
```

### 2. Add Your Files
- Copy music file to `public/music/`
- Copy video file to `public/videos/`
- Copy photos to `public/images/`

### 3. Update Code References
- Music: Edit `src/app/App.tsx` line 21
- Video: Edit `src/app/components/VideoMemorySection.tsx` line 83
- Photos: Add to book pages as shown above

### 4. Test
Run `pnpm dev` and verify all media loads correctly

---

## 🎯 File Path Examples

### Absolute Paths (Use These)
```tsx
// ✅ Correct - Starts with /
<source src="/videos/our-video.mp4" />
<img src="/images/photo.jpg" />
new Audio('/music/song.mp3')
```

### Relative Paths (Don't Use)
```tsx
// ❌ Wrong - Don't use ./
<source src="./videos/our-video.mp4" />
<img src="../images/photo.jpg" />
```

---

## 🆘 Troubleshooting

### File Not Loading?
1. **Check file name spelling** - exact match required
2. **Verify file is in public folder** - not in src
3. **Use forward slashes** - `/` not `\`
4. **Path starts with** `/` - like `/videos/file.mp4`
5. **Check file extension** - .mp4 not .MP4

### Music Not Playing?
- Browser autoplay policy - user must interact first
- Check browser console for errors
- Verify MP3 format

### Video Shows Black Screen?
- Try MP4 with H.264 codec
- Reduce file size (under 50MB)
- Check video plays in browser directly

### Image Not Showing?
- Verify path is correct
- Check file permissions
- Try opening image URL directly in browser

---

## 💡 Pro Tips

1. **Name files clearly**: `our-beach-day.jpg` not `IMG_2847.jpg`
2. **Compress before uploading**: Smaller = faster loading
3. **Test locally first**: Make sure everything plays
4. **Backup originals**: Keep high-res versions elsewhere
5. **Mobile test**: Check on phone before deploying

---

## 🎁 Bonus: Adding a Photo Gallery

Want a dedicated photo gallery page?

### 1. Create Gallery Component

```tsx
// src/app/components/PhotoGallery.tsx
export function PhotoGallery() {
  const photos = [
    '/images/memory1.jpg',
    '/images/memory2.jpg',
    '/images/memory3.jpg',
    '/images/memory4.jpg',
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-8">
      {photos.map((photo, idx) => (
        <motion.img
          key={idx}
          src={photo}
          alt={`Memory ${idx + 1}`}
          className="rounded-2xl w-full h-64 object-cover cursor-pointer"
          whileHover={{ scale: 1.05 }}
          style={{
            boxShadow: '0 0 20px var(--glow-burgundy)',
          }}
        />
      ))}
    </div>
  );
}
```

### 2. Add to Book
Insert `<PhotoGallery />` in any book page!

---

Remember: All files in the `public` folder are served as-is from the root of your domain.

Happy customizing! 🤍
