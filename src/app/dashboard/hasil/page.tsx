"use client";

import { useState, useMemo } from 'react';
import { 
  Search, 
  Download, 
  GraduationCap, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Award,
  TrendingUp,
  TrendingDown,
  X,
  FileSpreadsheet
} from 'lucide-react';

interface HasilSiswa {
  id: string;
  nisn: string;
  nama: string;
  kelas: string;
  ujian: string;
  nilai: number;
  waktuKumpul: string;
  status: 'Lulus' | 'Remedial' | 'Dibatalkan';
  keterangan: string;
}

export default function HasilPage() {
  const [results, setResults] = useState<HasilSiswa[]>([
    { id: '1', nisn: '0081234567', nama: 'Muhammad Fikri', kelas: 'XII IPA 1', ujian: 'UAS Matematika Wajib', nilai: 88, waktuKumpul: '09:12', status: 'Lulus', keterangan: 'Mengerjakan Jujur' },
    { id: '2', nisn: '0089876543', nama: 'Riska Amelia', kelas: 'XII IPA 1', ujian: 'UAS Matematika Wajib', nilai: 96, waktuKumpul: '09:20', status: 'Lulus', keterangan: 'Mengerjakan Jujur' },
    { id: '3', nisn: '0072345678', nama: 'Andi Wijaya', kelas: 'XII IPA 2', ujian: 'UAS Matematika Wajib', nilai: 78, waktuKumpul: '09:28', status: 'Lulus', keterangan: 'Mengerjakan Jujur' },
    { id: '4', nisn: '0083456789', nama: 'Sarah Azhari', kelas: 'XII IPA 2', ujian: 'UAS Matematika Wajib', nilai: 64, waktuKumpul: '09:15', status: 'Remedial', keterangan: 'Di bawah KKM (75)' },
    { id: '5', nisn: '0074567890', nama: 'Farhan Ramadhan', kelas: 'XII IPA 1', ujian: 'UAS Matematika Wajib', nilai: 0, waktuKumpul: '09:05', status: 'Dibatalkan', keterangan: 'Pelanggaran: Keluar Browser Kios (3x)' },
    { id: '6', nisn: '0081112223', nama: 'Dewi Lestari', kelas: 'XII IPS 1', ujian: 'Tryout Bahasa Inggris', nilai: 85, waktuKumpul: '11:15', status: 'Lulus', keterangan: 'Mengerjakan Jujur' },
    { id: '7', nisn: '0082223334', nama: 'Eko Prasetyo', kelas: 'XII IPS 1', ujian: 'Tryout Bahasa Inggris', nilai: 72, waktuKumpul: '11:42', status: 'Remedial', keterangan: 'Di bawah KKM (75)' },
    { id: '8', nisn: '0083334445', nama: 'Bambang Subianto', kelas: 'XII IPS 2', ujian: 'Tryout Bahasa Inggris', nilai: 90, waktuKumpul: '11:30', status: 'Lulus', keterangan: 'Mengerjakan Jujur' },
    { id: '9', nisn: '0084445556', nama: 'Chandra Kirana', kelas: 'XII IPS 2', ujian: 'Tryout Bahasa Inggris', nilai: 0, waktuKumpul: '10:45', status: 'Dibatalkan', keterangan: 'Pelanggaran: Membuka Tab Baru' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUjian, setSelectedUjian] = useState('Semua');
  const [selectedKelas, setSelectedKelas] = useState('Semua');
  const [exporting, setExporting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const listUjian = ['Semua', 'UAS Matematika Wajib', 'Tryout Bahasa Inggris'];
  const listKelas = ['Semua', 'XII IPA 1', 'XII IPA 2', 'XII IPS 1', 'XII IPS 2'];

  const filteredResults = useMemo(() => {
    return results.filter(r => {
      const matchesSearch = r.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            r.nisn.includes(searchTerm);
      const matchesUjian = selectedUjian === 'Semua' ? true : r.ujian === selectedUjian;
      const matchesKelas = selectedKelas === 'Semua' ? true : r.kelas === selectedKelas;
      return matchesSearch && matchesUjian && matchesKelas;
    });
  }, [results, searchTerm, selectedUjian, selectedKelas]);

  const stats = useMemo(() => {
    const validScores = filteredResults.filter(r => r.status !== 'Dibatalkan');
    const totalCount = filteredResults.length;
    if (totalCount === 0) return { avg: 0, highest: 0, lowest: 0, passRate: 0, countLulus: 0, countPelanggaran: 0 };

    let sum = 0;
    let highest = 0;
    let lowest = validScores.length > 0 ? validScores[0].nilai : 0;
    let countLulus = 0;
    let countPelanggaran = 0;

    filteredResults.forEach(r => {
      if (r.status === 'Dibatalkan') {
        countPelanggaran++;
      } else {
        sum += r.nilai;
        if (r.nilai > highest) highest = r.nilai;
        if (r.nilai < lowest) lowest = r.nilai;
        if (r.status === 'Lulus') countLulus++;
      }
    });

    const activeParticipants = totalCount - countPelanggaran;
    const avg = activeParticipants > 0 ? Math.round(sum / activeParticipants) : 0;
    const passRate = activeParticipants > 0 ? Math.round((countLulus / activeParticipants) * 100) : 0;

    return {
      avg,
      highest,
      lowest,
      passRate,
      countLulus,
      countPelanggaran
    };
  }, [filteredResults]);

  const handleExport = () => {
    setExporting(true);
    setToastMessage('Menyiapkan berkas ekspor hasil ujian...');
    
    setTimeout(() => {
      setToastMessage('Sedang mengekspor data ke format Excel (XLSX)...');
      setTimeout(() => {
        setExporting(false);
        setToastMessage('Berhasil mengunduh Laporan_Hasil_Ujian.xlsx!');
        setTimeout(() => setToastMessage(''), 3000);
      }, 1500);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="toast toast-top toast-end z-50">
          <div className="alert alert-success shadow-lg text-white font-medium flex gap-2 rounded-xl">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-primary" />
            Hasil & Nilai Ujian
          </h1>
          <p className="text-base-content/70 mt-1">Pantau prestasi siswa, statistik nilai, kelulusan KKM, dan laporan integritas CBT.</p>
        </div>
        <button 
          className={`btn btn-primary text-white shadow-md shadow-primary/20 ${exporting ? 'loading' : ''}`}
          onClick={handleExport}
          disabled={exporting}
        >
          {!exporting && <FileSpreadsheet className="w-5 h-5 mr-1" />}
          {exporting ? 'Mengekspor...' : 'Ekspor Laporan'}
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-primary/50 transition-colors">
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Rata-rata Nilai</div>
            <div className="text-2xl font-bold text-primary">{stats.avg}</div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-success/50 transition-colors">
          <div className="p-3 bg-success/10 text-success rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Kelulusan KKM</div>
            <div className="text-2xl font-bold text-success">{stats.passRate}% <span className="text-xs font-normal text-base-content/50">({stats.countLulus} Siswa)</span></div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-success/50 transition-colors">
          <div className="p-3 bg-success/5 text-success rounded-xl">
            <span className="text-xl font-bold font-mono">↑</span>
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Nilai Tertinggi</div>
            <div className="text-2xl font-bold text-success">{stats.highest}</div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-error/50 transition-colors">
          <div className="p-3 bg-error/10 text-error rounded-xl">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Pelanggaran</div>
            <div className="text-2xl font-bold text-error">{stats.countPelanggaran} <span className="text-xs font-normal text-base-content/50">Diskalifikasi</span></div>
          </div>
        </div>
      </div>

      {/* Filter Options */}
      <div className="card bg-base-100 shadow-sm border border-base-200 p-4">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div className="grid grid-cols-2 md:flex md:flex-row gap-3 w-full md:w-auto">
            <div className="form-control">
              <select 
                className="select select-sm select-bordered rounded-lg"
                value={selectedUjian}
                onChange={(e) => setSelectedUjian(e.target.value)}
              >
                <option value="Semua">Semua Ujian</option>
                {listUjian.slice(1).map(u => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>

            <div className="form-control">
              <select 
                className="select select-sm select-bordered rounded-lg"
                value={selectedKelas}
                onChange={(e) => setSelectedKelas(e.target.value)}
              >
                <option value="Semua">Semua Kelas</option>
                {listKelas.slice(1).map(k => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-base-content/40" />
            <input
              type="text"
              placeholder="Cari siswa atau NISN..."
              className="input input-sm input-bordered pl-9 w-full rounded-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="card bg-base-100 shadow-sm border border-base-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-md w-full">
            <thead className="bg-base-200/50">
              <tr>
                <th>Detail Siswa</th>
                <th>Kelas</th>
                <th>Mata Pelajaran / Ujian</th>
                <th className="text-center">Nilai CBT</th>
                <th>Status KKM</th>
                <th>Integritas & Keterangan</th>
                <th>Selesai</th>
              </tr>
            </thead>
            <tbody>
              {filteredResults.length > 0 ? (
                filteredResults.map((r) => (
                  <tr key={r.id} className="hover:bg-base-200/30 transition-colors">
                    <td>
                      <div>
                        <span className="font-bold text-base-content">{r.nama}</span>
                        <div className="text-xs text-base-content/50 font-mono mt-0.5">NISN: {r.nisn}</div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-sm badge-ghost border-base-300 font-semibold">{r.kelas}</span>
                    </td>
                    <td>
                      <div className="text-xs font-semibold text-base-content/85">{r.ujian}</div>
                    </td>
                    <td className="text-center">
                      {r.status === 'Dibatalkan' ? (
                        <span className="text-error font-extrabold font-mono text-base">DISQ</span>
                      ) : (
                        <span className={`text-base font-black font-mono ${
                          r.nilai >= 75 ? 'text-success' : 'text-warning'
                        }`}>{r.nilai}</span>
                      )}
                    </td>
                    <td>
                      {r.status === 'Lulus' ? (
                        <span className="badge badge-sm bg-success/15 text-success border-success/30 font-semibold py-2 px-2.5">Lulus</span>
                      ) : r.status === 'Remedial' ? (
                        <span className="badge badge-sm bg-warning/15 text-warning border-warning/30 font-semibold py-2 px-2.5">Remedial</span>
                      ) : (
                        <span className="badge badge-sm bg-error/15 text-error border-error/30 font-semibold py-2 px-2.5">Diskalifikasi</span>
                      )}
                    </td>
                    <td>
                      <div className="flex items-center gap-1.5 text-xs text-base-content/75">
                        {r.status === 'Dibatalkan' ? (
                          <AlertTriangle className="w-4 h-4 text-error shrink-0" />
                        ) : r.nilai < 75 ? (
                          <TrendingDown className="w-4 h-4 text-warning shrink-0" />
                        ) : (
                          <CheckCircle className="w-4 h-4 text-success shrink-0" />
                        )}
                        <span className={r.status === 'Dibatalkan' ? 'text-error font-medium' : ''}>{r.keterangan}</span>
                      </div>
                    </td>
                    <td className="font-mono text-xs text-base-content/50">
                      {r.waktuKumpul}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-base-content/50">
                    <GraduationCap className="w-12 h-12 mx-auto mb-2 text-base-content/25" />
                    Tidak ada hasil ujian yang cocok dengan kriteria filter saat ini.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
