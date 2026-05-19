"use client";

import { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Layers, 
  BookOpen, 
  School, 
  Trash2, 
  Edit3, 
  X,
  CheckCircle,
  GraduationCap
} from 'lucide-react';

interface Kelas {
  id: string;
  nama: string;
  jurusan: 'IPA' | 'IPS' | 'Umum';
  siswaCount: number;
  waliKelas: string;
}

interface Mapel {
  id: string;
  kode: string;
  nama: string;
  kelompok: 'Wajib' | 'Peminatan IPA' | 'Peminatan IPS' | 'Umum';
  guruCount: number;
}

export default function KelasMapelPage() {
  const [activeTab, setActiveTab] = useState<'kelas' | 'mapel'>('kelas');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Kelas State
  const [classList, setClassList] = useState<Kelas[]>([
    { id: '1', nama: 'XII IPA 1', jurusan: 'IPA', siswaCount: 36, waliKelas: 'Siti Rahma, M.Pd.' },
    { id: '2', nama: 'XII IPA 2', jurusan: 'IPA', siswaCount: 36, waliKelas: 'Budi Santoso, S.Si.' },
    { id: '3', nama: 'XII IPS 1', jurusan: 'IPS', siswaCount: 32, waliKelas: 'Drs. Hermawan' },
    { id: '4', nama: 'XII IPS 2', jurusan: 'IPS', siswaCount: 32, waliKelas: 'Ahmad Yunus, S.Pd.' },
    { id: '5', nama: 'XI IPA 3', jurusan: 'IPA', siswaCount: 36, waliKelas: 'Sri Wahyuni, S.Si.' }
  ]);

  // Mapel State
  const [mapelList, setMapelList] = useState<Mapel[]>([
    { id: '1', kode: 'MTK-WJB', nama: 'Matematika Wajib', kelompok: 'Wajib', guruCount: 2 },
    { id: '2', kode: 'ING-WJB', nama: 'Bahasa Inggris', kelompok: 'Wajib', guruCount: 1 },
    { id: '3', kode: 'FIS-PMT', nama: 'Fisika', kelompok: 'Peminatan IPA', guruCount: 1 },
    { id: '4', kode: 'KIM-PMT', nama: 'Kimia', kelompok: 'Peminatan IPA', guruCount: 1 },
    { id: '5', kode: 'BIO-PMT', nama: 'Biologi', kelompok: 'Peminatan IPA', guruCount: 1 },
    { id: '6', kode: 'SEJ-WJB', nama: 'Sejarah', kelompok: 'Wajib', guruCount: 1 }
  ]);

  // Form State Kelas
  const [newNamaKelas, setNewNamaKelas] = useState('');
  const [newJurusan, setNewJurusan] = useState<'IPA' | 'IPS' | 'Umum'>('IPA');
  const [newWaliKelas, setNewWaliKelas] = useState('');

  // Form State Mapel
  const [newKodeMapel, setNewKodeMapel] = useState('');
  const [newNamaMapel, setNewNamaMapel] = useState('');
  const [newKelompokMapel, setNewKelompokMapel] = useState<'Wajib' | 'Peminatan IPA' | 'Peminatan IPS' | 'Umum'>('Wajib');

  // Editing State
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const filteredKelas = useMemo(() => {
    return classList.filter(k => 
      k.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
      k.waliKelas.toLowerCase().includes(searchTerm.toLowerCase()) || 
      k.jurusan.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [classList, searchTerm]);

  const filteredMapel = useMemo(() => {
    return mapelList.filter(m => 
      m.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
      m.kode.toLowerCase().includes(searchTerm.toLowerCase()) || 
      m.kelompok.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [mapelList, searchTerm]);

  const handleCreateKelas = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNamaKelas || !newWaliKelas) return;

    if (isEditing && editingId) {
      // Edit Mode
      setClassList(classList.map(k => k.id === editingId ? {
        ...k,
        nama: newNamaKelas,
        jurusan: newJurusan,
        waliKelas: newWaliKelas
      } : k));
      setToastMessage(`Kelas ${newNamaKelas} berhasil diperbarui!`);
    } else {
      // Create Mode
      const newKelasItem: Kelas = {
        id: (classList.length + 1).toString(),
        nama: newNamaKelas,
        jurusan: newJurusan,
        siswaCount: 36, // default mock
        waliKelas: newWaliKelas
      };
      setClassList([...classList, newKelasItem]);
      setToastMessage(`Kelas ${newNamaKelas} berhasil dibuat!`);
    }

    setIsModalOpen(false);
    setIsEditing(false);
    setEditingId(null);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleCreateMapel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKodeMapel || !newNamaMapel) return;

    if (isEditing && editingId) {
      // Edit Mode
      setMapelList(mapelList.map(m => m.id === editingId ? {
        ...m,
        kode: newKodeMapel.toUpperCase(),
        nama: newNamaMapel,
        kelompok: newKelompokMapel
      } : m));
      setToastMessage(`Mata pelajaran ${newNamaMapel} berhasil diperbarui!`);
    } else {
      // Create Mode
      const newMapelItem: Mapel = {
        id: (mapelList.length + 1).toString(),
        kode: newKodeMapel.toUpperCase(),
        nama: newNamaMapel,
        kelompok: newKelompokMapel,
        guruCount: 1 // default mock
      };
      setMapelList([...mapelList, newMapelItem]);
      setToastMessage(`Mata pelajaran ${newNamaMapel} (${newKodeMapel.toUpperCase()}) berhasil ditambahkan!`);
    }

    setIsModalOpen(false);
    setIsEditing(false);
    setEditingId(null);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleEditKelas = (kelas: Kelas) => {
    setNewNamaKelas(kelas.nama);
    setNewJurusan(kelas.jurusan);
    setNewWaliKelas(kelas.waliKelas);
    setIsEditing(true);
    setEditingId(kelas.id);
    setIsModalOpen(true);
  };

  const handleEditMapel = (mapel: Mapel) => {
    setNewKodeMapel(mapel.kode);
    setNewNamaMapel(mapel.nama);
    setNewKelompokMapel(mapel.kelompok);
    setIsEditing(true);
    setEditingId(mapel.id);
    setIsModalOpen(true);
  };

  const handleDeleteKelas = (id: string, nama: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus kelas ${nama}? Seluruh relasi siswa dan jadwal ujian pada kelas ini akan terpengaruh.`)) {
      setClassList(classList.filter(k => k.id !== id));
      setToastMessage(`Kelas ${nama} berhasil dihapus.`);
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  const handleDeleteMapel = (id: string, nama: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus mata pelajaran ${nama}? Seluruh bank soal di dalamnya akan terhapus.`)) {
      setMapelList(mapelList.filter(m => m.id !== id));
      setToastMessage(`Mata pelajaran ${nama} berhasil dihapus.`);
      setTimeout(() => setToastMessage(''), 3000);
    }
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
            <Layers className="w-8 h-8 text-primary" />
            Kelas & Mata Pelajaran
          </h1>
          <p className="text-base-content/70 mt-1">Konfigurasi rombel kelas pengikut ujian serta manajemen kode mata pelajaran CBT.</p>
        </div>
        <button className="btn btn-primary text-white shadow-md shadow-primary/20 w-full sm:w-auto" onClick={() => {
          setNewNamaKelas('');
          setNewWaliKelas('');
          setNewKodeMapel('');
          setNewNamaMapel('');
          setIsEditing(false);
          setEditingId(null);
          setIsModalOpen(true);
        }}>
          <Plus className="w-5 h-5 mr-1" />
          {activeTab === 'kelas' ? 'Tambah Rombel Kelas' : 'Tambah Mata Pelajaran'}
        </button>
      </div>

      {/* Tab Switcher */}
      <div className="tabs tabs-box bg-base-100 p-1 rounded-xl border border-base-200/80 shadow-sm flex max-w-md">
        <button 
          className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'kelas' 
              ? 'bg-primary text-primary-content shadow-md shadow-primary/10' 
              : 'text-base-content hover:bg-base-200/50'
          }`}
          onClick={() => {
            setActiveTab('kelas');
            setSearchTerm('');
          }}
        >
          <div className="flex items-center justify-center gap-2">
            <School className="w-4 h-4" />
            Manajemen Kelas
          </div>
        </button>
        <button 
          className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'mapel' 
              ? 'bg-primary text-primary-content shadow-md shadow-primary/10' 
              : 'text-base-content hover:bg-base-200/50'
          }`}
          onClick={() => {
            setActiveTab('mapel');
            setSearchTerm('');
          }}
        >
          <div className="flex items-center justify-center gap-2">
            <BookOpen className="w-4 h-4" />
            Mata Pelajaran (Mapel)
          </div>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="card bg-base-100 shadow-sm border border-base-200 p-4">
        <div className="flex justify-between items-center">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-base-content/40" />
            <input
              type="text"
              placeholder={activeTab === 'kelas' ? 'Cari rombel kelas, wali kelas...' : 'Cari mata pelajaran, kode, kelompok...'}
              className="input input-sm input-bordered pl-9 w-full rounded-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Tab 1: Manajemen Kelas */}
      {activeTab === 'kelas' && (
        <div className="card bg-base-100 shadow-sm border border-base-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table table-md w-full">
              <thead className="bg-base-200/50">
                <tr>
                  <th>Nama Rombel / Kelas</th>
                  <th>Jurusan</th>
                  <th>Jumlah Peserta Ujian</th>
                  <th>Wali Kelas / Pembina</th>
                  <th className="text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredKelas.length > 0 ? (
                  filteredKelas.map((k) => (
                    <tr key={k.id} className="hover:bg-base-200/30 transition-colors">
                      <td>
                        <span className="font-bold text-base-content text-base">{k.nama}</span>
                      </td>
                      <td>
                        <span className={`badge badge-sm font-semibold ${
                          k.jurusan === 'IPA' 
                            ? 'bg-blue-500/10 text-blue-600 border-blue-200' 
                            : k.jurusan === 'IPS'
                            ? 'bg-amber-500/10 text-amber-600 border-amber-200'
                            : 'bg-base-200 text-base-content/75 border-base-300'
                        }`}>
                          Jurusan {k.jurusan}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2 font-bold text-base-content/85">
                          <GraduationCap className="w-4 h-4 text-base-content/40" />
                          {k.siswaCount} Siswa
                        </div>
                      </td>
                      <td className="font-semibold text-base-content/80">{k.waliKelas}</td>
                      <td>
                        <div className="flex justify-end gap-1">
                          <button className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-primary" onClick={() => handleEditKelas(k)}>
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-error" onClick={() => handleDeleteKelas(k.id, k.nama)}>
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-base-content/50">
                      <School className="w-12 h-12 mx-auto mb-2 text-base-content/25" />
                      Tidak ada kelas yang cocok dengan pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Mata Pelajaran */}
      {activeTab === 'mapel' && (
        <div className="card bg-base-100 shadow-sm border border-base-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table table-md w-full">
              <thead className="bg-base-200/50">
                <tr>
                  <th>Kode Mata Pelajaran</th>
                  <th>Nama Lengkap Mapel</th>
                  <th>Kelompok Kurikulum</th>
                  <th>Jumlah Pengajar</th>
                  <th className="text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredMapel.length > 0 ? (
                  filteredMapel.map((m) => (
                    <tr key={m.id} className="hover:bg-base-200/30 transition-colors">
                      <td className="font-mono text-sm font-bold text-primary select-all">{m.kode}</td>
                      <td>
                        <span className="font-bold text-base-content">{m.nama}</span>
                      </td>
                      <td>
                        <span className={`badge badge-sm font-semibold ${
                          m.kelompok === 'Wajib' 
                            ? 'bg-emerald-500/10 text-emerald-600 border-emerald-200' 
                            : 'bg-indigo-500/10 text-indigo-600 border-indigo-200'
                        }`}>
                          {m.kelompok}
                        </span>
                      </td>
                      <td>
                        <div className="font-bold text-base-content/85">
                          {m.guruCount} Guru Pengampu
                        </div>
                      </td>
                      <td>
                        <div className="flex justify-end gap-1">
                          <button className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-primary" onClick={() => handleEditMapel(m)}>
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button className="btn btn-xs btn-outline btn-square text-base-content/50 hover:text-error" onClick={() => handleDeleteMapel(m.id, m.nama)}>
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-base-content/50">
                      <BookOpen className="w-12 h-12 mx-auto mb-2 text-base-content/25" />
                      Tidak ada mata pelajaran yang cocok dengan pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Creation/Edit Modal */}
      {isModalOpen && (
        <div className="modal modal-open z-50">
          <div className="modal-box max-w-md border border-base-200 shadow-2xl rounded-2xl p-6 bg-base-100">
            <div className="flex justify-between items-center border-b border-base-200 pb-3 mb-4">
              <h3 className="font-bold text-lg text-base-content flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                {activeTab === 'kelas' 
                  ? (isEditing ? 'Edit Rombel Kelas' : 'Tambah Rombel Kelas Baru')
                  : (isEditing ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran Baru')
                }
              </h3>
              <button className="btn btn-sm btn-circle btn-ghost" onClick={() => setIsModalOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            
            {activeTab === 'kelas' ? (
              <form onSubmit={handleCreateKelas} className="space-y-4">
                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Nama Rombel / Kelas</span></label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: XII IPA 3"
                    className="input input-sm input-bordered w-full rounded-lg"
                    value={newNamaKelas}
                    onChange={(e) => setNewNamaKelas(e.target.value)}
                  />
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Jurusan Kelas</span></label>
                  <select 
                    className="select select-sm select-bordered w-full rounded-lg"
                    value={newJurusan}
                    onChange={(e) => setNewJurusan(e.target.value as any)}
                  >
                    <option value="IPA">IPA (Ilmu Pengetahuan Alam)</option>
                    <option value="IPS">IPS (Ilmu Pengetahuan Sosial)</option>
                    <option value="Umum">Umum</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Wali Kelas / Pembina</span></label>
                  <input
                    type="text"
                    required
                    placeholder="Nama Lengkap Wali Kelas beserta Gelar"
                    className="input input-sm input-bordered w-full rounded-lg"
                    value={newWaliKelas}
                    onChange={(e) => setNewWaliKelas(e.target.value)}
                  />
                </div>

                <div className="modal-action border-t border-base-200 pt-4 mt-6">
                  <button type="button" className="btn btn-sm btn-ghost" onClick={() => setIsModalOpen(false)}>Batal</button>
                  <button type="submit" className="btn btn-sm btn-primary text-white px-5">{isEditing ? 'Perbarui Kelas' : 'Simpan Kelas'}</button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleCreateMapel} className="space-y-4">
                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Kode Mata Pelajaran (Singkatan)</span></label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: MTK-WJB atau FIS-PMT"
                    maxLength={10}
                    className="input input-sm input-bordered w-full font-mono rounded-lg"
                    value={newKodeMapel}
                    onChange={(e) => setNewKodeMapel(e.target.value)}
                  />
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Nama Lengkap Mata Pelajaran</span></label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Matematika Peminatan"
                    className="input input-sm input-bordered w-full rounded-lg"
                    value={newNamaMapel}
                    onChange={(e) => setNewNamaMapel(e.target.value)}
                  />
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Kelompok Pelajaran</span></label>
                  <select 
                    className="select select-sm select-bordered w-full rounded-lg"
                    value={newKelompokMapel}
                    onChange={(e) => setNewKelompokMapel(e.target.value as any)}
                  >
                    <option value="Wajib">Wajib (Umum)</option>
                    <option value="Peminatan IPA">Peminatan IPA</option>
                    <option value="Peminatan IPS">Peminatan IPS</option>
                    <option value="Umum">Umum</option>
                  </select>
                </div>

                <div className="modal-action border-t border-base-200 pt-4 mt-6">
                  <button type="button" className="btn btn-sm btn-ghost" onClick={() => setIsModalOpen(false)}>Batal</button>
                  <button type="submit" className="btn btn-sm btn-primary text-white px-5">{isEditing ? 'Perbarui Mapel' : 'Simpan Mapel'}</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
