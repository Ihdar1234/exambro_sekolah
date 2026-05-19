export default function DashboardIndex() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Dashboard</h1>
          <p className="text-base-content/70 mt-1">Selamat datang di ExamBrowser Enterprise CBT.</p>
        </div>
        <button className="btn btn-primary text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          Buat Ujian Baru
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-base-content/60 text-sm font-semibold mb-1">Total Siswa</div>
                <div className="text-3xl font-bold">1,248</div>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
            </div>
            <div className="mt-4 text-xs text-success flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
              <span>+12% dari bulan lalu</span>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-base-content/60 text-sm font-semibold mb-1">Ujian Aktif</div>
                <div className="text-3xl font-bold">12</div>
              </div>
              <div className="w-12 h-12 rounded-lg bg-info/10 flex items-center justify-center text-info">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
            </div>
            <div className="mt-4 text-xs text-info flex items-center">
              <span>Sedang berlangsung hari ini</span>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-base-content/60 text-sm font-semibold mb-1">Bank Soal</div>
                <div className="text-3xl font-bold">8,439</div>
              </div>
              <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center text-warning">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              </div>
            </div>
            <div className="mt-4 text-xs text-base-content/60 flex items-center">
              <span>Total soal tersedia</span>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200">
          <div className="card-body p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-base-content/60 text-sm font-semibold mb-1">Pelanggaran</div>
                <div className="text-3xl font-bold text-error">3</div>
              </div>
              <div className="w-12 h-12 rounded-lg bg-error/10 flex items-center justify-center text-error">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
              </div>
            </div>
            <div className="mt-4 text-xs text-error flex items-center">
              <span>Perlu ditinjau segera</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="card bg-base-100 shadow-sm border border-base-200 mt-6">
        <div className="card-body p-0">
          <div className="px-6 py-4 border-b border-base-200 flex justify-between items-center">
            <h2 className="card-title text-lg">Ujian Sedang Berlangsung</h2>
            <button className="btn btn-sm btn-ghost text-primary">Lihat Semua</button>
          </div>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead className="bg-base-200/50">
                <tr>
                  <th>Nama Ujian</th>
                  <th>Kelas</th>
                  <th>Status</th>
                  <th>Peserta Hadir</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-base-200/30">
                  <td>
                    <div className="font-bold">UAS Matematika Wajib</div>
                    <div className="text-xs text-base-content/60">Token: MTK24X</div>
                  </td>
                  <td>XII IPA 1, XII IPA 2</td>
                  <td><span className="badge badge-success badge-sm">Berlangsung</span></td>
                  <td>68 / 72</td>
                  <td><button className="btn btn-xs btn-outline btn-primary">Monitor</button></td>
                </tr>
                <tr className="hover:bg-base-200/30">
                  <td>
                    <div className="font-bold">Tryout Bahasa Inggris</div>
                    <div className="text-xs text-base-content/60">Token: ENG-TO</div>
                  </td>
                  <td>Semua Kelas XII</td>
                  <td><span className="badge badge-success badge-sm">Berlangsung</span></td>
                  <td>210 / 250</td>
                  <td><button className="btn btn-xs btn-outline btn-primary">Monitor</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
