
import Link from 'next/link';

export default function Navbar({ projectName, pages }: { projectName: string, pages: any[] }) {
  return (
    <nav className="flex items-center justify-between p-6 bg-white border-b">
      <Link href="/" className="text-xl font-bold">{projectName}</Link>
      <div className="space-x-4">
        {pages.map((page, i) => (
          <Link key={i} href={page.route} className="hover:text-blue-600">
            {page.title}
          </Link>
        ))}
      </div>
    </nav>
  );
}
      