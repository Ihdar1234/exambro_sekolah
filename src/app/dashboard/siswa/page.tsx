"use client";

import { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Users, 
  UserPlus, 
  Upload, 
  Key, 
  Edit3, 
  Trash2, 
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface Siswa {
  id: string;
  nisn: string;
  nama: string;
  kelas: string;
  username: string;
  status: boolean; // Aktif / Non-Aktif
}

export default function SiswaPage() {
  const [students, setStudents] = useState<Siswa[]>([
    { id: '1', nisn: '0081234567', nama: 'Muhammad Fikri', kelas: 'XII IPA 1', username: 'fikri.cbt', status: true },
    { id: '2', nisn: '0089876543', nama: 'Riska Amelia', kelas: 'XII IPA 1', username: 'riska.cbt', status: true },
    { id: '3', nisn: '0072345678', nama: 'Andi Wijaya', kelas: 'XII IPA 2', username: 'andi.cbt', status: true },
    { id: '4', nisn: '0083456789', nama: 'Sarah Azhari', kelas: 'XII IPA 2', username: 'sarah.cbt', status: false },
    { id: '5', nisn: '0074567890', nama: 'Farhan Ramadhan', kelas: 'XII IPA 1', username: 'farhan.cbt', status: true },
    { id: '6', nisn: '0081112223', nama: 'Dewi Lestari', kelas: 'XII IPS 1', username: 'dewi.cbt', status: true },
    { id: '7', nisn: '0082223334', nama: 'Eko Prasetyo', kelas: 'XII IPS 1', username: 'eko.cbt', status: true },
    { id: '8', nisn: '0083334445', nama: 'Bambang Subianto', kelas: 'XII IPS 2', username: 'bambang.cbt', status: false }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedKelas, setSelectedKelas] = useState('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Form State
  const [newNISN, setNewNISN] = useState('');
  const [newNama, setNewNama] = useState('');
  const [newKelas, setNewKelas] = useState('XII IPA 1');
  const [newUsername, setNewUsername] = useState('');

  // Editing State
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const listKelas = ['Semua', 'XII IPA 1', 'XII IPA 2', 'XII IPS 1', 'XII IPS 2'];

  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const matchesSearch = s.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            s.nisn.includes(searchTerm) || 
                            s.username.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesKelas = selectedKelas === 'Semua' ? true : s.kelas === selectedKelas;
      return matchesSearch && matchesKelas;
    });
  }, [students, searchTerm, selectedKelas]);

  const stats = useMemo(() => {
    return {
      total: students.length,
      aktif: students.filter(s => s.status).length,
      nonAktif: students.filter(s => !s.status).length
    };
  }, [students]);

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNISN || !newNama || !newUsername) return;

    if (isEditing && editingId) {
      // Edit mode
      setStudents(students.map(s => s.id === editingId ? {
        ...s,
        nisn: newNISN,
        nama: newNama,
        kelas: newKelas,
        username: newUsername.toLowerCase()
      } : s));
      setToastMessage(`Data siswa ${newNama} berhasil diperbarui!`);
    } else {
      // Create mode
      const newStudent: Siswa = {
        id: (students.length + 1).toString(),
        nisn: newNISN,
        nama: newNama,
        kelas: newKelas,
        username: newUsername.toLowerCase(),
        status: true
      };
      setStudents([newStudent, ...students]);
      setToastMessage(`Siswa ${newNama} berhasil ditambahkan!`);
    }

    setIsModalOpen(false);
    setIsEditing(false);
    setEditingId(null);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleEdit = (siswa: Siswa) => {
    setNewNISN(siswa.nisn);
    setNewNama(siswa.nama);
    setNewKelas(siswa.kelas);
    setNewUsername(siswa.username);
    setIsEditing(true);
    setEditingId(siswa.id);
    setIsModalOpen(true);
  };

  const handleResetPassword = (siswa: Siswa) => {
    setToastMessage(`Password ${siswa.nama} berhasil di-reset ke default: ${siswa.nisn}`);
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleDelete = (id: string, nama: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus data siswa ${nama}? Tindakan ini tidak bisa dibatalkan.`)) {
      setStudents(students.filter(s => s.id !== id));
      setToastMessage(`Data siswa ${nama} berhasil dihapus.`);
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  const toggleStatus = (id: string) => {
    setStudents(students.map(s => s.id === id ? { ...s, status: !s.status } : s));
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
            <Users className="w-8 h-8 text-primary" />
            Data Siswa (Peserta)
          </h1>
          <p className="text-base-content/70 mt-1">Kelola data induk peserta ujian CBT, status keaktifan akun, dan reset kredensial.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="btn btn-outline border-base-300 text-base-content hover:bg-base-200/50 flex-1 sm:flex-initial" onClick={() => {
            setToastMessage("Fitur import XLSX sedang disiapkan...");
            setTimeout(() => setToastMessage(""), 2000);
          }}>
            <Upload className="w-4 h-4 mr-1" />
            Import Excel
          </button>
          <button className="btn btn-primary text-white shadow-md shadow-primary/20 flex-1 sm:flex-initial" onClick={() => {
            setNewNISN('');
            setNewNama('');
            setNewKelas('XII IPA 1');
            setNewUsername('');
            setIsEditing(false);
            setEditingId(null);
            setIsModalOpen(true);
          }}>
            <UserPlus className="w-5 h-5 mr-1" />
            Tambah Siswa
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-primary/50 transition-colors">
          <div className="p-3 bg-base-200 text-base-content rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Total Siswa</div>
            <div className="text-2xl font-bold">{stats.total}</div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-success/50 transition-colors">
          <div className="p-3 bg-success/10 text-success rounded-xl">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Akun Aktif</div>
            <div className="text-2xl font-bold text-success">{stats.aktif}</div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-error/50 transition-colors">
          <div className="p-3 bg-error/10 text-error rounded-xl">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base-content/60 text-xs font-semibold uppercase">Non-Aktif</div>
            <div className="text-2xl font-bold text-error">{stats.nonAktif}</div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card bg-base-100 shadow-sm border border-base-200 p-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="form-control w-full md:w-48">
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

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-base-content/40" />
            <input
              type="text"
              placeholder="Cari siswa, NISN, username..."
              className="input input-sm input-bordered pl-9 w-full rounded-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="card bg-base-100 shadow-sm border border-base-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-md w-full">
            <thead className="bg-base-200/50">
              <tr>
                <th>NISN</th>
                <th>Nama Lengkap</th>
                <th>Kelas</th>
                <th>Username Akun</th>
                <th className="text-center">Status Ujian</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-base-200/30 transition-colors">
                    <td className="font-mono text-xs font-bold text-base-content/75 select-all">{s.nisn}</td>
                    <td>
                      <span className="font-bold text-base-content">{s.nama}</span>
                    </td>
                    <td>
                      <span className="badge badge-sm badge-ghost border-base-300 font-semibold">{s.kelas}</span>
                    </td>
                    <td className="font-mono text-xs text-primary font-semibold">{s.username}</td>
                    <td className="text-center">
                      <div className="flex justify-center items-center gap-2">
                        <input 
                          type="checkbox" 
                          className="toggle toggle-primary toggle-sm"
                          checked={s.status}
                          onChange={() => toggleStatus(s.id)}
                        />
                        <span className={`text-xs font-semibold select-none ${s.status ? 'text-success' : 'text-base-content/40'}`}>
                          {s.status ? 'Aktif' : 'Non-Aktif'}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div className="flex justify-end gap-1">
                        <button 
                          className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-primary tooltip tooltip-left" 
                          data-tip="Reset Password"
                          onClick={() => handleResetPassword(s)}
                        >
                          <Key className="w-3.5 h-3.5" />
                        </button>
                        <button className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-primary" onClick={() => handleEdit(s)}>
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-error" onClick={() => handleDelete(s.id, s.nama)}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-base-content/50">
                    <Users className="w-12 h-12 mx-auto mb-2 text-base-content/25" />
                    Tidak ada data siswa ditemukan yang cocok dengan pencarian.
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
                {isEditing ? 'Edit Data Siswa' : 'Registrasi Siswa Baru'}
              </h3>
              <button className="btn btn-sm btn-circle btn-ghost" onClick={() => setIsModalOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleCreateStudent} className="space-y-4">
              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">NISN (Nomor Induk Siswa Nasional)</span></label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 0087654321 (10 digit)"
                  maxLength={10}
                  className="input input-sm input-bordered w-full font-mono rounded-lg"
                  value={newNISN}
                  onChange={(e) => {
                    setNewNISN(e.target.value);
                    if (newNama && !isEditing) {
                      const baseUser = newNama.toLowerCase().split(' ')[0] || 'siswa';
                      setNewUsername(`${baseUser}.${e.target.value.substring(e.target.value.length - 4)}`);
                    }
                  }}
                />
              </div>

              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Nama Lengkap Siswa</span></label>
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap Siswa"
                  className="input input-sm input-bordered w-full rounded-lg"
                  value={newNama}
                  onChange={(e) => {
                    setNewNama(e.target.value);
                    if (newNISN && !isEditing) {
                      const baseUser = e.target.value.toLowerCase().split(' ')[0] || 'siswa';
                      setNewUsername(`${baseUser}.${newNISN.substring(newNISN.length - 4)}`);
                    }
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Pilih Rombel / Kelas</span></label>
                  <select 
                    className="select select-sm select-bordered w-full rounded-lg"
                    value={newKelas}
                    onChange={(e) => setNewKelas(e.target.value)}
                  >
                    <option value="XII IPA 1">XII IPA 1</option>
                    <option value="XII IPA 2">XII IPA 2</option>
                    <option value="XII IPS 1">XII IPS 1</option>
                    <option value="XII IPS 2">XII IPS 2</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Username Akun</span></label>
                  <input
                    type="text"
                    required
                    placeholder="fikri.cbt"
                    className="input input-sm input-bordered w-full font-mono text-xs rounded-lg"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="bg-base-200/50 p-3 rounded-lg text-xs text-base-content/60 space-y-1 mt-2">
                <p className="font-semibold text-base-content/80">Keterangan Akun Default:</p>
                <p>• Password awal siswa disamakan dengan <strong>NISN</strong> masing-masing.</p>
                <p>• Akun baru akan langsung berstatus <strong>Aktif</strong> dan dapat masuk ke CBT client.</p>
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
