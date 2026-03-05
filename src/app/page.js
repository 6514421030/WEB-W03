import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-20 text-center text-black">

      <h1 className="text-7xl font-black tracking-tighter mb-4">
        HOMEPAGE
      </h1>
      <p className="text-2xl font-bold mb-20">
        Ratchapol Ngonniam
      </p>

      <div className="flex flex-col items-center gap-12">
        <Link href="/bio" className="text-3xl font-bold !text-black no-underline hover:opacity-50 transition-opacity">
          Bio
        </Link>
        
        <Link href="/assignments" className="text-3xl font-bold !text-black no-underline hover:opacity-50 transition-opacity">
          Assignments
        </Link>
        
        <Link href="/projects" className="text-3xl font-bold !text-black no-underline hover:opacity-50 transition-opacity">
          Project
        </Link>
      </div>

    </div>
  );
}