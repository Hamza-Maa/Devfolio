# Portfolio Website

A modern, fully-featured portfolio website built with React, TypeScript, and Tailwind CSS. Showcase your work, skills, experience, and testimonials with smooth animations and a responsive design.

## Features

- **Animated Hero Section** - Eye-catching introduction with animated background
- **Projects Showcase** - Display your portfolio projects with descriptions
- **Skills Section** - Highlight your technical and professional skills
- **Experience Timeline** - Showcase your work history and achievements
- **Testimonials** - Display client and colleague recommendations
- **Contact Section** - Easy-to-use contact form
- **Responsive Design** - Fully optimized for mobile, tablet, and desktop
- **Smooth Animations** - Professional transitions and micro-interactions
- **Dark Mode Ready** - Modern aesthetic with great contrast

## Tech Stack

- **Frontend Framework:** React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Build Tool:** Vite
- **Database:** Supabase
- **Icons:** Lucide React
- **Animations:** Anime.js

## Getting Started

### Prerequisites

- Node.js 16+ and npm installed
- Supabase account (for data persistence)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env` (if available) or create a `.env` file
   - Add your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Run the development server:
```bash
npm run dev
```

5. Open `http://localhost:5173` in your browser

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint to check code quality
- `npm run typecheck` - Check TypeScript types

## Project Structure

```
src/
├── components/          # React components
│   ├── Hero.tsx        # Hero section
│   ├── Projects.tsx    # Projects showcase
│   ├── Skills.tsx      # Skills section
│   ├── Experience.tsx  # Experience timeline
│   ├── Testimonials.tsx # Testimonials section
│   ├── Contact.tsx     # Contact form
│   ├── Navigation.tsx  # Navigation bar
│   ├── Footer.tsx      # Footer
│   └── ...
├── lib/
│   └── supabase.ts     # Supabase client setup
├── utils/
│   └── animations.ts   # Animation utilities
├── App.tsx             # Main app component
├── index.css           # Global styles
└── main.tsx            # Entry point
```

## Database Setup

This project uses Supabase for data persistence. The database schema includes tables for:
- Projects
- Skills
- Experience
- Testimonials

Migrations are automatically applied when you set up Supabase. Ensure Row Level Security (RLS) is properly configured for your tables.

## Customization

### Update Content

Edit the database tables in Supabase to customize:
- Portfolio projects
- Skills and expertise
- Work experience
- Client testimonials

### Styling

- Colors and theme: Edit `tailwind.config.js`
- Global styles: Edit `src/index.css`
- Component styles: Use Tailwind classes in component files

### Animations

Fine-tune animations in:
- `src/components/AnimatedBackground.tsx` - Background animations
- `src/utils/animations.ts` - Animation utilities
- Individual components with inline Tailwind animations

## Deployment

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Add environment variables in Netlify settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Set build command: `npm run build`
5. Set publish directory: `dist`
6. Deploy!

### Other Platforms

- **Vercel:** Connect your GitHub repo, set build command to `npm run build`
- **GitHub Pages:** Use `npm run build` and deploy the `dist/` folder

## Security

- Never commit `.env` file (it's in `.gitignore`)
- Supabase keys prefixed with `VITE_` are safe for client-side exposure
- Always use Row Level Security (RLS) on Supabase tables
- Validate and sanitize user input on the backend

## Performance

- Static site generation where possible
- Optimized images and assets
- Code splitting with Vite
- Lazy loading for heavy components
- CSS minification in production build

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Build fails
- Run `npm install` to ensure all dependencies are installed
- Check TypeScript errors with `npm run typecheck`
- Clear `node_modules` and run `npm install` again

### Data not loading
- Verify Supabase credentials in `.env`
- Check Supabase database tables exist and have data
- Ensure Row Level Security policies allow public access if needed
- Open browser console for error messages

### Styling issues
- Run `npm run build` and check `dist/` folder
- Clear browser cache
- Check Tailwind configuration in `tailwind.config.js`

## Contributing

Feel free to fork this project and customize it for your own portfolio. Contributions are welcome!

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions:
- Check existing GitHub issues
- Review Supabase documentation
- Check Vite and React documentation

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
