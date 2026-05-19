"use client";

import { useState, useMemo } from 'react';
import { 
  ClipboardList, Search, 
  Plus, 
  RefreshCw, 
  Trash2, 
  Edit3, 
  Clock, 
  Users, 
  Key, 
  X,
  Play,
  Calendar,
  CheckCircle2,
  BookOpen
} from 'lucide-react';

interface Ujian {
  id: string;
  nama: string;
  mapel: string;
  kelas: string;
  token: string;
  status: 'Aktif' | 'Dijadwalkan' | 'Selesai';
  waktu: string;
  durasi: number;
  hadir: number;
  totalSiswa: number;
}

export default function UjianPage() {
  const [exams, setExams] = useState<Ujian[]>([
    { id: '1', nama: 'UAS Matematika Wajib', mapel: 'Matematika', kelas: 'XII IPA 1, XII IPA 2', token: 'MTK24X', status: 'Aktif', waktu: 'Hari ini, 07:30 - 09:30', durasi: 120, hadir: 68, totalSiswa: 72 },
    { id: '2', nama: 'Tryout Bahasa Inggris', mapel: 'Bahasa Inggris', kelas: 'Semua Kelas XII', token: 'ENG-TO', status: 'Aktif', waktu: 'Hari ini, 10:00 - 12:00', durasi: 120, hadir: 210, totalSiswa: 250 },
    { id: '3', nama: 'UTS Fisika', mapel: 'Fisika', kelas: 'XI IPA 3', token: 'FIS-11', status: 'Dijadwalkan', waktu: 'Besok, 08:00 - 10:00', durasi: 120, hadir: 0, totalSiswa: 36 },
    { id: '4', nama: 'UAS Kimia', mapel: 'Kimia', kelas: 'XII IPA 1, 2, 3', token: 'CHM-12', status: 'Selesai', waktu: 'Kemarin, 08:00 - 10:00', durasi: 120, hadir: 108, totalSiswa: 108 },
    { id: '5', nama: 'Ulangan Harian Sejarah', mapel: 'Sejarah', kelas: 'X IPS 1', token: 'SEJ-X1', status: 'Selesai', waktu: '15 Mei 2026, 13:00 - 14:30', durasi: 90, hadir: 32, totalSiswa: 32 },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Aktif' | 'Dijadwalkan' | 'Selesai'>('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newNama, setNewNama] = useState('');
  const [newMapel, setNewMapel] = useState('Matematika');
  const [newKelas, setNewKelas] = useState('');
  const [newDurasi, setNewDurasi] = useState(90);
  const [newWaktu, setNewWaktu] = useState('');
  const [newToken, setNewToken] = useState('');

  // Editing State
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const generateToken = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let token = '';
    for (let i = 0; i < 6; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return token;
  };

  const handleOpenModal = () => {
    setNewNama('');
    setNewMapel('Matematika');
    setNewKelas('');
    setNewDurasi(90);
    setNewWaktu('Besok, 08:00 - 09:30');
    setNewToken(generateToken());
    setIsEditing(false);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleEdit = (ex: Ujian) => {
    setNewNama(ex.nama);
    setNewMapel(ex.mapel);
    setNewKelas(ex.kelas);
    setNewDurasi(ex.durasi);
    setNewWaktu(ex.waktu);
    setNewToken(ex.token);
    setIsEditing(true);
    setEditingId(ex.id);
    setIsModalOpen(true);
  };

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNama || !newKelas || !newToken) return;

    if (isEditing && editingId) {
      // Edit Mode
      setExams(exams.map(ex => ex.id === editingId ? {
        ...ex,
        nama: newNama,
        mapel: newMapel,
        kelas: newKelas,
        token: newToken.toUpperCase(),
        durasi: Number(newDurasi),
        waktu: newWaktu
      } : ex));
    } else {
      // Create Mode
      const newExam: Ujian = {
        id: (exams.length + 1).toString(),
        nama: newNama,
        mapel: newMapel,
        kelas: newKelas,
        token: newToken.toUpperCase(),
        status: 'Dijadwalkan',
        waktu: newWaktu,
        durasi: Number(newDurasi),
        hadir: 0,
        totalSiswa: 36
      };
      setExams([newExam, ...exams]);
    }

    setIsModalOpen(false);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus ujian ini?')) {
      setExams(exams.filter(ex => ex.id !== id));
    }
  };

  const handleRefreshToken = (id: string) => {
    const newTokenVal = generateToken();
    setExams(exams.map(ex => ex.id === id ? { ...ex, token: newTokenVal } : ex));
  };

  const filteredExams = useMemo(() => {
    return exams.filter(ex => {
      const matchesSearch = ex.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            ex.mapel.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            ex.kelas.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'Semua' ? true : ex.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [exams, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: exams.length,
      aktif: exams.filter(ex => ex.status === 'Aktif').length,
      dijadwalkan: exams.filter(ex => ex.status === 'Dijadwalkan').length,
      selesai: exams.filter(ex => ex.status === 'Selesai').length,
    };
  }, [exams]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content flex items-center gap-2">
            <ClipboardList className="w-8 h-8 text-primary" />
            Manajemen Ujian
          </h1>
          <p className="text-base-content/70 mt-1">Kelola dan pantau seluruh jadwal serta status ujian CBT aktif.</p>
        </div>
        <button className="btn btn-primary text-white shadow-md shadow-primary/20" onClick={handleOpenModal}>
          <Plus className="w-5 h-5 mr-1" />
          Buat Ujian Baru
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-primary/50 transition-colors">
          <div className="p-3 bg-base-200 text-base-content rounded-xl">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Total Ujian</div>
            <div className="text-2xl font-bold">{stats.total}</div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-success/50 transition-colors">
          <div className="p-3 bg-success/10 text-success rounded-xl">
            <Play className="w-6 h-6 fill-success/20" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Aktif</div>
            <div className="text-2xl font-bold text-success">{stats.aktif}</div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-warning/50 transition-colors">
          <div className="p-3 bg-warning/10 text-warning rounded-xl">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Dijadwalkan</div>
            <div className="text-2xl font-bold text-warning">{stats.dijadwalkan}</div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-neutral/50 transition-colors">
          <div className="p-3 bg-base-200 text-base-content rounded-xl">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Selesai</div>
            <div className="text-2xl font-bold">{stats.selesai}</div>
          </div>
        </div>
      </div>

      {/* Filter and Search Panel */}
      <div className="card bg-base-100 shadow-sm border border-base-200 p-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="join w-full md:w-auto overflow-x-auto">
            {(['Semua', 'Aktif', 'Dijadwalkan', 'Selesai'] as const).map((filter) => (
              <button
                key={filter}
                className={`join-item btn btn-sm ${
                  statusFilter === filter ? 'btn-primary text-white' : 'btn-ghost'
                }`}
                onClick={() => setStatusFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-base-content/40" />
            <input
              type="text"
              placeholder="Cari ujian, mapel, kelas..."
              className="input input-sm input-bordered pl-9 w-full rounded-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Exams Table */}
      <div className="card bg-base-100 shadow-sm border border-base-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-md w-full">
            <thead className="bg-base-200/50">
              <tr>
                <th>Detail Ujian</th>
                <th>Mata Pelajaran</th>
                <th>Waktu & Durasi</th>
                <th>Token</th>
                <th>Kehadiran</th>
                <th>Status</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredExams.length > 0 ? (
                filteredExams.map((ex) => (
                  <tr key={ex.id} className="hover:bg-base-200/30 transition-colors">
                    <td>
                      <div>
                        <span className="font-bold text-base-content hover:text-primary transition-colors cursor-pointer">{ex.nama}</span>
                        <div className="text-xs text-base-content/60 mt-0.5">Kelas: <span className="font-medium text-base-content/75">{ex.kelas}</span></div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-outline border-primary/20 text-primary font-medium">{ex.mapel}</span>
                    </td>
                    <td>
                      <div className="flex flex-col gap-1 text-xs">
                        <span className="flex items-center text-base-content/85"><Calendar className="w-3.5 h-3.5 mr-1 text-base-content/40" /> {ex.waktu}</span>
                        <span className="flex items-center text-base-content/65"><Clock className="w-3.5 h-3.5 mr-1 text-base-content/40" /> {ex.durasi} Menit</span>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <code className="bg-base-200 text-base-content px-2.5 py-1 rounded font-mono text-sm font-bold border border-base-300 select-all tracking-wider">{ex.token}</code>
                        {ex.status !== 'Selesai' && (
                          <button 
                            className="btn btn-ghost btn-xs btn-square text-base-content/50 hover:text-primary tooltip tooltip-right" 
                            data-tip="Refresh Token"
                            onClick={() => handleRefreshToken(ex.id)}
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-bold text-base-content/80">{ex.hadir} / {ex.totalSiswa} <span className="font-normal text-base-content/50">({Math.round((ex.hadir / ex.totalSiswa) * 100)}%)</span></span>
                        <progress className="progress progress-primary w-24 h-1.5" value={ex.hadir} max={ex.totalSiswa}></progress>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-sm font-semibold py-2 px-2.5 ${
                        ex.status === 'Aktif' 
                          ? 'bg-success/15 text-success border-success/30' 
                          : ex.status === 'Dijadwalkan'
                          ? 'bg-warning/15 text-warning border-warning/30'
                          : 'bg-base-200 text-base-content/70 border-base-300'
                      }`}>
                        {ex.status}
                      </span>
                    </td>
                    <td>
                      <div className="flex justify-end gap-1">
                        {ex.status === 'Aktif' && (
                          <button className="btn btn-xs btn-success text-white shadow-sm">Monitor</button>
                        )}
                        <button className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-primary" onClick={() => handleEdit(ex)}>
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-error hover:border-error/30" onClick={() => handleDelete(ex.id)}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-base-content/50">
                    <BookOpen className="w-12 h-12 mx-auto mb-2 text-base-content/25" />
                    Tidak ada ujian ditemukan yang cocok dengan kriteria pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Creation/Edit Modal */}
      {isModalOpen && (
        <div className="modal modal-open z-50">
          <div className="modal-box max-w-md border border-base-200 shadow-2xl rounded-2xl p-6 bg-base-100">
            <div className="flex justify-between items-center border-b border-base-200 pb-3 mb-4">
              <h3 className="font-bold text-lg text-base-content flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                {isEditing ? 'Edit Detail Ujian' : 'Buat Ujian Baru'}
              </h3>
              <button className="btn btn-sm btn-circle btn-ghost" onClick={() => setIsModalOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleCreateExam} className="space-y-4">
              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Nama Ujian</span></label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Penilaian Harian Matematika"
                  className="input input-sm input-bordered w-full rounded-lg"
                  value={newNama}
                  onChange={(e) => setNewNama(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Mata Pelajaran</span></label>
                  <select 
                    className="select select-sm select-bordered w-full rounded-lg"
                    value={newMapel}
                    onChange={(e) => setNewMapel(e.target.value)}
                  >
                    <option value="Matematika">Matematika</option>
                    <option value="Bahasa Inggris">Bahasa Inggris</option>
                    <option value="Bahasa Indonesia">Bahasa Indonesia</option>
                    <option value="Fisika">Fisika</option>
                    <option value="Kimia">Kimia</option>
                    <option value="Biologi">Biologi</option>
                    <option value="Sejarah">Sejarah</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Token Ujian</span></label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      required
                      placeholder="MTK24X"
                      maxLength={6}
                      className="input input-sm input-bordered w-full font-mono text-center font-bold tracking-wider rounded-lg"
                      value={newToken}
                      onChange={(e) => setNewToken(e.target.value)}
                    />
                    <button 
                      type="button" 
                      className="btn btn-sm btn-square btn-outline border-base-300"
                      onClick={() => setNewToken(generateToken())}
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Pilih Kelas</span></label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: XII IPA 1, XII IPA 2"
                  className="input input-sm input-bordered w-full rounded-lg"
                  value={newKelas}
                  onChange={(e) => setNewKelas(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Durasi Pengerjaan</span></label>
                  <label className="input input-sm input-bordered flex items-center gap-2 rounded-lg">
                    <input
                      type="number"
                      required
                      className="w-full text-right font-medium pr-1"
                      value={newDurasi}
                      onChange={(e) => setNewDurasi(Number(e.target.value))}
                    />
                    <span className="text-xs text-base-content/50">Menit</span>
                  </label>
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Waktu Pelaksanaan</span></label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Besok, 08:00 - 10:00"
                    className="input input-sm input-bordered w-full rounded-lg text-xs"
                    value={newWaktu}
                    onChange={(e) => setNewWaktu(e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-action border-t border-base-200 pt-4 mt-6">
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => setIsModalOpen(false)}>Batal</button>
                <button type="submit" className="btn btn-sm btn-primary text-white px-5">{isEditing ? 'Perbarui Jadwal' : 'Simpan Jadwal'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
