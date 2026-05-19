"use client";

import { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  UserCheck, 
  UserPlus, 
  Mail, 
  Edit3, 
  Trash2, 
  X,
  CheckCircle,
  ShieldAlert
} from 'lucide-react';

interface Guru {
  id: string;
  nip: string;
  nama: string;
  mapelUtama: string;
  username: string;
  role: 'Admin CBT' | 'Guru Mapel';
  status: boolean;
}

export default function GuruPage() {
  const [teachers, setTeachers] = useState<Guru[]>([
    { id: '1', nip: '197405122003121002', nama: 'Drs. Hermawan', mapelUtama: 'Matematika', username: 'hermawan.cbt', role: 'Guru Mapel', status: true },
    { id: '2', nip: '198203152008042001', nama: 'Siti Rahma, M.Pd.', mapelUtama: 'Bahasa Inggris', username: 'sitirahma.cbt', role: 'Guru Mapel', status: true },
    { id: '3', nip: '198904222015031001', nama: 'Budi Santoso, S.Si.', mapelUtama: 'Fisika', username: 'budisantoso.cbt', role: 'Guru Mapel', status: true },
    { id: '4', nip: '197801082005012003', nama: 'Dr. Endang Lestari', mapelUtama: 'Kimia', username: 'endang.cbt', role: 'Admin CBT', status: true },
    { id: '5', nip: '199109302020121003', nama: 'Ahmad Yunus, S.Pd.', mapelUtama: 'Sejarah', username: 'ahmadyunus.cbt', role: 'Guru Mapel', status: true },
    { id: '6', nip: '198506142010012004', nama: 'Sri Wahyuni, S.Si.', mapelUtama: 'Biologi', username: 'sriwahyuni.cbt', role: 'Guru Mapel', status: false }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Form State
  const [newNIP, setNewNIP] = useState('');
  const [newNama, setNewNama] = useState('');
  const [newMapel, setNewMapel] = useState('Matematika');
  const [newRole, setNewRole] = useState<'Admin CBT' | 'Guru Mapel'>('Guru Mapel');
  const [newUsername, setNewUsername] = useState('');

  // Editing State
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const filteredTeachers = useMemo(() => {
    return teachers.filter(t => {
      const matchesSearch = t.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            t.nip.includes(searchTerm) || 
                            t.mapelUtama.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = selectedRole === 'Semua' ? true : t.role === selectedRole;
      return matchesSearch && matchesRole;
    });
  }, [teachers, searchTerm, selectedRole]);

  const stats = useMemo(() => {
    return {
      total: teachers.length,
      admin: teachers.filter(t => t.role === 'Admin CBT').length,
      guru: teachers.filter(t => t.role === 'Guru Mapel').length,
    };
  }, [teachers]);

  const handleCreateTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNIP || !newNama || !newUsername) return;

    if (isEditing && editingId) {
      // Edit Mode
      setTeachers(teachers.map(t => t.id === editingId ? {
        ...t,
        nip: newNIP,
        nama: newNama,
        mapelUtama: newMapel,
        role: newRole,
        username: newUsername.toLowerCase()
      } : t));
      setToastMessage(`Data guru ${newNama} berhasil diperbarui!`);
    } else {
      // Create Mode
      const newTeacher: Guru = {
        id: (teachers.length + 1).toString(),
        nip: newNIP,
        nama: newNama,
        mapelUtama: newMapel,
        username: newUsername.toLowerCase(),
        role: newRole,
        status: true
      };
      setTeachers([newTeacher, ...teachers]);
      setToastMessage(`Guru ${newNama} berhasil didaftarkan!`);
    }

    setIsModalOpen(false);
    setIsEditing(false);
    setEditingId(null);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleEdit = (guru: Guru) => {
    setNewNIP(guru.nip);
    setNewNama(guru.nama);
    setNewMapel(guru.mapelUtama);
    setNewRole(guru.role);
    setNewUsername(guru.username);
    setIsEditing(true);
    setEditingId(guru.id);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, nama: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus data guru ${nama}? Akses mereka ke dashboard akan dicabut secara permanen.`)) {
      setTeachers(teachers.filter(t => t.id !== id));
      setToastMessage(`Data guru ${nama} berhasil dihapus.`);
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  const toggleStatus = (id: string) => {
    setTeachers(teachers.map(t => t.id === id ? { ...t, status: !t.status } : t));
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="toast toast-top toast-end z-50">
          <div className="alert alert-info shadow-lg text-white font-medium flex gap-2 rounded-xl bg-primary">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content flex items-center gap-2">
            <UserCheck className="w-8 h-8 text-primary" />
            Data Guru & Staf
          </h1>
          <p className="text-base-content/70 mt-1">Kelola kredensial pengajar, wewenang pembuatan soal, dan wewenang pengawas CBT.</p>
        </div>
        <button className="btn btn-primary text-white shadow-md shadow-primary/20 w-full sm:w-auto" onClick={() => {
          setNewNIP('');
          setNewNama('');
          setNewMapel('Matematika');
          setNewRole('Guru Mapel');
          setNewUsername('');
          setIsEditing(false);
          setEditingId(null);
          setIsModalOpen(true);
        }}>
          <UserPlus className="w-5 h-5 mr-1" />
          Daftarkan Guru
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-primary/50 transition-colors">
          <div className="p-3 bg-base-200 text-base-content rounded-xl">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Total Staf</div>
            <div className="text-2xl font-bold">{stats.total}</div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-success/50 transition-colors">
          <div className="p-3 bg-success/10 text-success rounded-xl">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Admin Utama</div>
            <div className="text-2xl font-bold text-success">{stats.admin}</div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-info/50 transition-colors">
          <div className="p-3 bg-info/10 text-info rounded-xl">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Guru Mapel</div>
            <div className="text-2xl font-bold text-info">{stats.guru}</div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card bg-base-100 shadow-sm border border-base-200 p-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-2 w-full md:w-auto">
            {(['Semua', 'Admin CBT', 'Guru Mapel'] as const).map((role) => (
              <button
                key={role}
                className={`btn btn-sm ${
                  selectedRole === role ? 'btn-primary text-white shadow-sm' : 'btn-ghost text-base-content/85'
                }`}
                onClick={() => setSelectedRole(role)}
              >
                {role}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-base-content/40" />
            <input
              type="text"
              placeholder="Cari guru, NIP, mapel..."
              className="input input-sm input-bordered pl-9 w-full rounded-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Teachers Table */}
      <div className="card bg-base-100 shadow-sm border border-base-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-md w-full">
            <thead className="bg-base-200/50">
              <tr>
                <th>Guru / Pengajar</th>
                <th>NIP Resmi</th>
                <th>Mata Pelajaran Utama</th>
                <th>Username Akun</th>
                <th>Hak Akses</th>
                <th className="text-center">Akses Login</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.length > 0 ? (
                filteredTeachers.map((t) => (
                  <tr key={t.id} className="hover:bg-base-200/30 transition-colors">
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs select-none">
                          {t.nama.replace(/(Drs\.|Dr\.|M\.Pd\.|S\.Si\.|S\.Pd\.)/g, '').trim().substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <span className="font-bold text-base-content">{t.nama}</span>
                          <div className="text-xs text-base-content/50 mt-0.5 flex items-center"><Mail className="w-3 h-3 mr-1" /> {t.username}@sekolah.sch.id</div>
                        </div>
                      </div>
                    </td>
                    <td className="font-mono text-xs font-bold text-base-content/75 select-all">{t.nip}</td>
                    <td>
                      <span className="badge badge-sm badge-outline border-primary/20 text-primary font-medium">{t.mapelUtama}</span>
                    </td>
                    <td className="font-mono text-xs font-semibold text-base-content/80">{t.username}</td>
                    <td>
                      <span className={`badge badge-sm font-semibold py-2 px-2.5 ${
                        t.role === 'Admin CBT' 
                          ? 'bg-success/15 text-success border-success/30' 
                          : 'bg-info/15 text-info border-info/30'
                      }`}>
                        {t.role}
                      </span>
                    </td>
                    <td className="text-center">
                      <div className="flex justify-center items-center gap-2">
                        <input 
                          type="checkbox" 
                          className="toggle toggle-primary toggle-sm"
                          checked={t.status}
                          onChange={() => toggleStatus(t.id)}
                        />
                        <span className={`text-xs font-semibold select-none ${t.status ? 'text-success' : 'text-base-content/40'}`}>
                          {t.status ? 'Aktif' : 'Dicabut'}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div className="flex justify-end gap-1">
                        <button className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-primary" onClick={() => handleEdit(t)}>
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-error" onClick={() => handleDelete(t.id, t.nama)}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-base-content/50">
                    <UserCheck className="w-12 h-12 mx-auto mb-2 text-base-content/25" />
                    Tidak ada data guru ditemukan yang cocok dengan kriteria pencarian.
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
                <UserPlus className="w-5 h-5 text-primary" />
                {isEditing ? 'Edit Data Guru' : 'Registrasi Guru Baru'}
              </h3>
              <button className="btn btn-sm btn-circle btn-ghost" onClick={() => setIsModalOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleCreateTeacher} className="space-y-4">
              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">NIP Guru (Nomor Induk Pegawai)</span></label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 198506142010012004 (18 digit)"
                  maxLength={18}
                  className="input input-sm input-bordered w-full font-mono rounded-lg"
                  value={newNIP}
                  onChange={(e) => {
                    setNewNIP(e.target.value);
                    if (newNama && !isEditing) {
                      const cleanName = newNama.replace(/(Drs\.|Dr\.|M\.Pd\.|S\.Si\.|S\.Pd\.)/g, '').trim().toLowerCase().split(' ')[0] || 'guru';
                      setNewUsername(cleanName);
                    }
                  }}
                />
              </div>

              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Nama Lengkap Guru beserta Gelar</span></label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Sri Wahyuni, S.Si."
                  className="input input-sm input-bordered w-full rounded-lg"
                  value={newNama}
                  onChange={(e) => {
                    setNewNama(e.target.value);
                    if (newNIP && !isEditing) {
                      const cleanName = e.target.value.replace(/(Drs\.|Dr\.|M\.Pd\.|S\.Si\.|S\.Pd\.)/g, '').trim().toLowerCase().split(' ')[0] || 'guru';
                      setNewUsername(cleanName);
                    }
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Mata Pelajaran Utama</span></label>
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
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Hak Akses Sistem</span></label>
                  <select 
                    className="select select-sm select-bordered w-full rounded-lg"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as any)}
                  >
                    <option value="Guru Mapel">Guru Mapel</option>
                    <option value="Admin CBT">Admin CBT (Penuh)</option>
                  </select>
                </div>
              </div>

              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Username Akun</span></label>
                <input
                  type="text"
                  required
                  placeholder="sriwahyuni"
                  className="input input-sm input-bordered w-full font-mono text-xs rounded-lg"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                />
              </div>

              <div className="bg-base-200/50 p-3 rounded-lg text-xs text-base-content/60 mt-2 space-y-1">
                <p className="font-semibold text-base-content/80">Keterangan Akses Akun:</p>
                <p>• <strong>Guru Mapel</strong>: Hanya bisa mengelola bank soal dan jadwal ujian miliknya sendiri.</p>
                <p>• <strong>Admin CBT</strong>: Akses penuh termasuk reset password, hapus data, dan kelola guru lain.</p>
              </div>

              <div className="modal-action border-t border-base-200 pt-4 mt-6">
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => setIsModalOpen(false)}>Batal</button>
                <button type="submit" className="btn btn-sm btn-primary text-white px-5">{isEditing ? 'Perbarui Data' : 'Simpan Data'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
