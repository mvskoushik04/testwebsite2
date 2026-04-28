import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="container-lg flex flex-col items-center text-center">
        <span className="eyebrow">404</span>
        <h1 className="h-display mt-4 text-5xl">We can’t find that page</h1>
        <p className="mt-4 max-w-lg text-ink-600">The page you’re looking for might have been moved. Let’s get you back to the homepage.</p>
        <Link href="/" className="btn-primary mt-8"><Home className="h-4 w-4" /> Back to Home</Link>
      </div>
    </section>
  );
}
