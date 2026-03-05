import Link from 'next/link';

export default function ProjectsPage() {
  const myProjects = [
    { 
      title: "Portfolio Website", 
      desc: "เว็บไซต์พอร์ตโฟลิโอส่วนตัว พัฒนาด้วย Next.js",
    },
  ];

  return (
    <div className="py-20 text-black max-w-4xl mx-auto">
      <h1 className="text-5xl font-black uppercase tracking-widest mb-16 text-center">
        PROJECTS
      </h1>
      <div className="flex flex-col gap-8">
        {myProjects.map((project, index) => (
          <div key={index} className="border border-black p-8 bg-white hover:bg-slate-50 transition-colors">
            <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
            <p className="text-lg font-medium opacity-80 leading-relaxed">
              {project.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}