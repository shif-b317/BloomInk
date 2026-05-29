import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';
import Blog from './models/Blog.js';
import Comment from './models/Comment.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bloomink';

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB for seeding...');
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected.');

    // Clear existing data
    console.log('Clearing old records...');
    await User.deleteMany({});
    await Blog.deleteMany({});
    await Comment.deleteMany({});

    // Hash dummy passwords
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create seed users
    console.log('Creating seed users...');
    const elena = await User.create({
      username: 'Elena Rostova',
      email: 'elena@bloomink.com',
      password: hashedPassword,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&fit=crop',
      bio: 'Lead Editor & Space Architect. I believe writing is a form of spatial design. We build rooms with paragraphs.',
    });

    const julian = await User.create({
      username: 'Julian Vane',
      email: 'julian@bloomink.com',
      password: hashedPassword,
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&fit=crop',
      bio: 'Design critic, travel writer, and typography collector. Exploring minimal textures.',
    });

    console.log('Seed users created.');

    // Create seed blogs
    console.log('Seeding blog posts...');
    
    const blogsToInsert = [
      {
        title: 'The Art of Slow Living: Crafting Daily Rituals',
        summary: 'Explore the daily habits and ambient structures that support deep creative focus, from tea ceremonies to offline sketching.',
        content: `# The Art of Slow Living
        
In a world that measures success by speed, taking a step back to practice slow living has become a form of quiet revolution. Slow living isn't about doing everything at a snail's pace; it's about doing things at the *right* pace. It is about being fully present in the moments that matter.

## Designing a Morning Ritual

Most of our mornings are spent responding to alarms, checking email alerts, and rushing out of the door. By replacing this stress with a structured ritual, we frame our day with intention.

Here is a simple structure to experiment with:
- **Offline First Hour**: Keep your device off until you have finished your first coffee or tea.
- **Ambient Journaling**: Spend 10 minutes writing down your thoughts, unfiltered, on physical paper.
- **Physical Touch**: Spend a few moments checking on your houseplants or feeling the morning breeze.

> "Nature does not hurry, yet everything is accomplished." — Lao Tzu

## Creating Physical Spaces for Mindfulness

The architecture of your room dictates the architecture of your thoughts. If your room is cluttered, your focus will be scattered. Try implementing clean lines, warm tones, and natural fibers to create a restorative creative corner.
`,
        image: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=800&fit=crop',
        category: 'Lifestyle',
        tags: ['slowliving', 'mindfulness', 'rituals', 'organic'],
        author: elena._id,
        readTime: '4 min read',
        likes: [julian._id],
      },
      {
        title: 'The Soft Editorial Design Trend: Pastel Aesthetics in Web',
        summary: 'Analyzing the shift from high-contrast grids to fluid typography, warm backgrounds, and organic color palettes in modern web development.',
        content: `# The Soft Editorial Web
        
Web design is undergoing a massive shift. For years, we were dominated by stark white backgrounds, bright neon highlights, and rigid CSS frameworks. Today, designers and developers are reclaiming a sense of texture, depth, and softness.

## Why Warm Backgrounds Matter

Stark white screens create cognitive fatigue. By shifting our background to soft off-whites like Oat Milk (#F7F1E6), we instantly signal to the user's nervous system that they can stay a while. The goal is to make the browser screen feel like premium uncoated paper.

## Color Harmonies

An editorial color system shouldn't clash. By combining earthy highlights (like Canyon Clay) with neutral shadows (like Forest Floor), we build contrast that is both accessible and extremely satisfying to look at.

## Fluid Typography

Typography is the voice of your interface. Pairing elegant serif headers (like Playfair Display) with highly readable sans-serif body text (like Inter) establishes a clear visual hierarchy that feels sophisticated, spacious, and premium.
`,
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&fit=crop',
        category: 'Design',
        tags: ['webdesign', 'editorial', 'typography', 'pastel'],
        author: elena._id,
        readTime: '5 min read',
        likes: [],
      },
      {
        title: 'Eucalyptus & Oat Milk: A Copenhagen Travel Guide',
        summary: 'A visual diary documenting the interior design styles, material selections, and serene workspaces of Denmark’s capital.',
        content: `# Copenhagen Travel Diary
        
Copenhagen is a city built on the concept of *Hygge* — a quality of coziness and comfortable friendliness that engenders a feeling of contentment. This diary documents a three-day tour through Copenhagen’s design hubs and workspace cafes.

## Day 1: The Design Atelier

Visiting the studios in Nørrebro reveals a consistent appreciation for organic textures. Oak tables, linen curtains, and eucalyptus foliage fill the rooms, framing clean workstations where developers and artists collaborate.

## Local Café Culture

If you find yourself in the city center, skip the chains and head to local bakeries. Sitting by the window with an oat milk flat white, watching cyclists slide through the morning mist, is the ultimate Copenhagen experience.

- **Atelier September**: Known for aesthetic breakfast plates and beautiful antique furniture.
- **Koffee & Co**: An industrial workspace with warm lighting and spacious wooden tables.
`,
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&fit=crop',
        category: 'Travel',
        tags: ['copenhagen', 'denmark', 'travelguide', 'hygge'],
        author: julian._id,
        readTime: '6 min read',
        likes: [elena._id],
      },
      {
        title: 'Building Fluid React UIs with Framer Motion',
        summary: 'A developer guide on utilizing spring physics, staggered entry layouts, and custom page routes to bring apps to life.',
        content: `# Fluid Motion in React
        
Motion shouldn't be an afterthought. When implemented correctly, transitions guide the user's attention, hint at spatial layouts, and make interactions feel premium and responsive.

## The Power of Springs

Linear transitions feel robotic. Real-world objects have weight and momentum. By using spring configurations in Framer Motion, we simulate physical inertia:

\`\`\`javascript
const transition = {
  type: "spring",
  stiffness: 100,
  damping: 15
};
\`\`\`

## Staggered Card Entrances

When loading grids of article cards, entering them all at once can feel jarring. Staggering the entrance animation creates a beautiful waterfall effect that delights the eye:

- Set transition delay based on index.
- Use animate-in states that translate cards slightly upwards while fading opacity from 0 to 1.
`,
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&fit=crop',
        category: 'Technology',
        tags: ['react', 'framer-motion', 'frontend', 'animation'],
        author: julian._id,
        readTime: '4 min read',
        likes: [elena._id],
      },
      {
        title: 'Practicing Monotasking: A Mindfulness Manifesto',
        summary: 'A short critique on the myth of productivity through multitasking, and how to train your mind to focus on one thing.',
        content: `# A Mindfulness Manifesto
        
We have been conditioned to believe that multitasking is a superpower. In reality, it is a recipe for fractured attention and cognitive fatigue. When we shift rapidly between tasks, we leave "attention residue" on each item we touch, reducing our overall output quality.

## The Practice of Monotasking

Monotasking is simple but incredibly difficult in our notification-driven environment. It means doing exactly *one* thing at a time with full devotion.

### How to Begin:
1. **Single Tab Mode**: Open only the tab you are currently working on. Close everything else.
2. **Deep Work Blocks**: Commit to 25 minutes of undivided attention, followed by a 5-minute break (the Pomodoro technique).
3. **Physical Isolation**: Put your phone in another room or keep it face down on silent mode.
`,
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&fit=crop',
        category: 'Mindfulness',
        tags: ['mindfulness', 'productivity', 'slowwork', 'focus'],
        author: elena._id,
        readTime: '3 min read',
        likes: [],
      },
      {
        title: 'Wabi-Sabi Ceramics: Embracing Clay Imperfections',
        summary: 'Reviewing the aesthetics of contemporary handcrafted pottery, celebrating rough glazes and asymmetrical forms.',
        content: `# Wabi-Sabi Ceramics
        
In traditional Japanese aesthetics, Wabi-Sabi is a world view centered on the acceptance of transience and imperfection. This philosophy is nowhere more apparent than in modern pottery and ceramics.

## The Beauty of the Asymmetrical

Industrial manufacturing has made perfect plates and bowls cheap and abundant. Handcrafted ceramics offer the opposite: asymmetrical rims, uneven glaze drips, and rough earthy textures. These imperfections tell the story of the maker's hands.

## Earthy Color Palettes

We see a return to volcanic ashes, coarse clays, and soft pastel minerals. Utilizing shades of Eucalyptus, Canyon Clay, and Oat Milk creates dinnerware that elevates dining into a sensory ritual.
`,
        image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=800&fit=crop',
        category: 'Art',
        tags: ['ceramics', 'pottery', 'wabisabi', 'craftsmanship'],
        author: julian._id,
        readTime: '5 min read',
        likes: [elena._id],
      }
    ];

    const insertedBlogs = await Blog.insertMany(blogsToInsert);
    console.log(`Seeded ${insertedBlogs.length} articles.`);

    // Create seed comments
    console.log('Seeding initial comments...');
    await Comment.create([
      {
        user: julian._id,
        blog: insertedBlogs[0]._id, // Slow living
        text: 'This is a beautifully written piece. The offline morning hour has completely changed how I approach my design tasks during the day.',
      },
      {
        user: elena._id,
        blog: insertedBlogs[2]._id, // Copenhagen travel
        text: 'Atelier September is truly a gem! I love their soft linen tablecloths. Excellent guide, Julian.',
      },
      {
        user: elena._id,
        blog: insertedBlogs[3]._id, // Framer Motion
        text: 'The code example is super helpful. I will try to implement staggered lists on our landing pages this weekend.',
      }
    ]);

    console.log('Comments seeded successfully.');

    // Save bookmarks for users
    elena.bookmarks.push(insertedBlogs[2]._id); // Bookmarks copenhagen
    await elena.save();
    
    julian.bookmarks.push(insertedBlogs[0]._id); // Bookmarks slow living
    await julian.save();

    console.log('Bookmarks populated successfully.');
    console.log('Database Seeding Complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
