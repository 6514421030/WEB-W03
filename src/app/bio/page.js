export default function BioPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-5xl font-black uppercase tracking-widest mb-16 text-center">Bio</h1>
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-8">
        <div className="w-32 h-32 bg-slate-200 rounded-full shrink-0 mx-auto md:mx-0"></div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">นายรัชพล โงนเนียม</h2>
          <p className="text-slate-600 leading-relaxed">
            ผมกำลังศึกษาอยู่ที่มหาวิทยาลัยราชภัฏรำไพพรรณี ชั้นปีที่ 4 คณะวิทยาการคอมพิวเตอร์และเทคโนโลยีสารสนเทศ สาขาเทศโนโลยีสารสนเทศ
          </p>
        </div>
      </div>
    </div>
  );
}