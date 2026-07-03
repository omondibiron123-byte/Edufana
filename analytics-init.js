// Vercel Web Analytics initialization script
import { inject } from '@vercel/analytics';

// Initialize Vercel Analytics
inject({
  mode: 'auto',
  debug: false
});
