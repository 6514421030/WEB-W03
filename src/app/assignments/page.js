export default function AssignmentsPage() {
  const myAssignments = [
    { id: 1, name: "w03", subject: "เทคโนโลยีเว็บเซอร์วิส", status: "ส่งแล้ว", date: "5 Feb 2026" },

  ];

  return (
    <div>
      <h1 className="text-5xl font-black uppercase tracking-widest mb-16 text-center">Assignments</h1>
      <div className="overflow-x-auto bg-white rounded-xl shadow-sm border">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="p-4 font-semibold">ชื่องาน</th>
              <th className="p-4 font-semibold">วิชา</th>
              <th className="p-4 font-semibold">สถานะ</th>
              <th className="p-4 font-semibold">วันที่</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {myAssignments.map((task) => (
              <tr key={task.id} className="hover:bg-slate-50">
                <td className="p-4">{task.name}</td>
                <td className="p-4 text-slate-500">{task.subject}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-md text-xs ${task.status === 'ส่งแล้ว' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {task.status}
                  </span>
                </td>
                <td className="p-4 text-slate-400 text-sm">{task.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
