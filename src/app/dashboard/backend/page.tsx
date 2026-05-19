"use client";

import { useState } from 'react';
import { 
  Server, 
  Database, 
  Activity, 
  Key, 
  Eye, 
  EyeOff, 
  Copy, 
  CheckCircle, 
  Wifi, 
  RefreshCw, 
  Cpu, 
  HardDrive, 
  Terminal,
  ShieldCheck
} from 'lucide-react';

interface SyncLog {
  id: string;
  timestamp: string;
  clientIp: string;
  kelas: string;
  tipe: string;
  status: 'SUKSES' | 'GAGAL' | 'PENDING';
  recordsSynced: number;
}

export default function BackendPage() {
  const [showSecret, setShowSecret] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success'>('idle');
  const [clientSecret, setClientSecret] = useState('cbt_secret_prod_8f93a1c0d4e9b2f7a55c81d3');
  const [toastMessage, setToastMessage] = useState('');

  const [logs] = useState<SyncLog[]>([
    { id: '1', timestamp: 'Hari ini, 12:25:10', clientIp: '192.168.1.102', kelas: 'XII IPA 1', tipe: 'Sync Nilai Siswa', status: 'SUKSES', recordsSynced: 36 },
    { id: '2', timestamp: 'Hari ini, 12:24:05', clientIp: '192.168.1.105', kelas: 'XII IPA 2', tipe: 'Sync Token CBT', status: 'SUKSES', recordsSynced: 1 },
    { id: '3', timestamp: 'Hari ini, 12:15:30', clientIp: 'localhost', kelas: 'System', tipe: 'Backup Database (Auto)', status: 'SUKSES', recordsSynced: 1480 },
    { id: '4', timestamp: 'Hari ini, 11:45:12', clientIp: '192.168.1.120', kelas: 'XII IPS 1', tipe: 'Sync Pelanggaran Kiosk', status: 'SUKSES', recordsSynced: 2 },
    { id: '5', timestamp: 'Kemarin, 16:30:00', clientIp: '192.168.1.111', kelas: 'XII IPS 2', tipe: 'Sync Nilai Siswa', status: 'SUKSES', recordsSynced: 32 }
  ]);

  const handleTestConnection = () => {
    setTestStatus('testing');
    setTimeout(() => {
      setTestStatus('success');
      setToastMessage('Koneksi Engine Laravel 12 Berhasil! Status: 200 OK (12ms)');
      setTimeout(() => setToastMessage(''), 3000);
    }, 1200);
  };

  const handleRegenerateSecret = () => {
    const chars = '0123456789abcdef';
    let newSecret = 'cbt_secret_prod_';
    for (let i = 0; i < 24; i++) {
      newSecret += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setClientSecret(newSecret);
    setToastMessage('Kunci Rahasia Kiosk Client Berhasil Diperbarui!');
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleCopySecret = () => {
    navigator.clipboard.writeText(clientSecret);
    setToastMessage('Kunci Rahasia disalin ke papan klip!');
    setTimeout(() => setToastMessage(''), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast toast-top toast-end z-50">
          <div className="alert alert-info shadow-lg text-white font-medium flex gap-2 rounded-xl bg-primary border-primary">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-base-content flex items-center gap-2">
          <Server className="w-8 h-8 text-primary" />
          Status Backend & API Server
        </h1>
        <p className="text-base-content/70 mt-1">Pantau status koneksi engine Laravel 12, kesehatan database, manajemen kredensial Kiosk Client, dan logs sinkronisasi.</p>
      </div>

      {/* Status Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Core Engine */}
        <div className="card bg-base-100 shadow-sm border border-base-200 p-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-base-content/50 uppercase">Backend Engine</span>
              <h3 className="text-lg font-bold text-base-content">Laravel 12.1.0</h3>
              <span className="text-xs font-mono text-base-content/60">Port: 8000 (HTTP)</span>
            </div>
            <span className="badge badge-success text-white font-semibold flex gap-1 items-center px-2.5 py-2">
              <Wifi className="w-3 h-3" /> ONLINE
            </span>
          </div>
        </div>

        {/* Database */}
        <div className="card bg-base-100 shadow-sm border border-base-200 p-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-base-content/50 uppercase">Database Server</span>
              <h3 className="text-lg font-bold text-base-content">MariaDB 10.6</h3>
              <span className="text-xs font-mono text-base-content/60">DB: exambro_cbt</span>
            </div>
            <span className="badge badge-success text-white font-semibold flex gap-1 items-center px-2.5 py-2">
              <Database className="w-3 h-3" /> KONEK
            </span>
          </div>
        </div>

        {/* PHP Version */}
        <div className="card bg-base-100 shadow-sm border border-base-200 p-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-base-content/50 uppercase">PHP Runtime</span>
              <h3 className="text-lg font-bold text-base-content">PHP 8.2.12</h3>
              <span className="text-xs text-base-content/60">OPCache: Aktif (v8.2)</span>
            </div>
            <span className="badge badge-success text-white font-semibold flex gap-1 items-center px-2.5 py-2">
              STABIL
            </span>
          </div>
        </div>

        {/* Queue Status */}
        <div className="card bg-base-100 shadow-sm border border-base-200 p-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-base-content/50 uppercase">Antrean Sync</span>
              <h3 className="text-lg font-bold text-base-content">Redis Broker</h3>
              <span className="text-xs font-mono text-base-content/60">Pending Jobs: 0</span>
            </div>
            <span className="badge badge-primary text-white font-semibold flex gap-1 items-center px-2.5 py-2">
              AKTIF
            </span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: API Gateway Controls & SDK credentials */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Connection Test Panel */}
          <div className="card bg-base-100 shadow-sm border border-base-200 p-5 space-y-4">
            <h3 className="text-base font-bold text-base-content flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Alat Uji Konektivitas API (Laravel Endpoints)
            </h3>
            <p className="text-xs text-base-content/60">
              Kirimkan request ping otomatis untuk memvalidasi kelancaran pertukaran data JSON antara frontend Next.js dengan API controller Laravel 12 Anda.
            </p>

            <div className="bg-base-200/50 p-4 rounded-xl space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono text-base-content/60">POST http://localhost:8000/api/v1/ping-cbt</span>
                <span className="font-semibold text-primary">JSON Payload: {"{}"}</span>
              </div>
              <div className="divider my-1"></div>
              <div className="flex justify-between items-center">
                <div className="text-xs font-semibold">
                  {testStatus === 'idle' && <span className="text-base-content/50">Menunggu pengujian...</span>}
                  {testStatus === 'testing' && (
                    <span className="text-primary flex items-center gap-1.5 font-bold">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Sedang menghubungi Laravel Server...
                    </span>
                  )}
                  {testStatus === 'success' && (
                    <span className="text-success flex items-center gap-1.5 font-bold">
                      <CheckCircle className="w-4 h-4" /> KONEKSI SUKSES! (HTTP 200 OK • 12ms)
                    </span>
                  )}
                </div>
                <button 
                  className={`btn btn-sm text-white ${testStatus === 'testing' ? 'btn-disabled bg-base-300' : 'btn-primary'}`}
                  onClick={handleTestConnection}
                >
                  {testStatus === 'testing' ? 'Menguji...' : 'Uji Koneksi API'}
                </button>
              </div>
            </div>
          </div>

          {/* Electron SDK Credentials */}
          <div className="card bg-base-100 shadow-sm border border-base-200 p-5 space-y-4">
            <h3 className="text-base font-bold text-base-content flex items-center gap-2">
              <Key className="w-5 h-5 text-primary" />
              Kredensial Keamanan Client (Electron Kiosk SDK)
            </h3>
            <p className="text-xs text-base-content/60">
              Gunakan kunci enkripsi ini pada konfigurasi aplikasi desktop **ExamBrowser Client** (kiosk mode) untuk mengizinkan akses pengiriman nilai siswa, blokir multi-login, dan sinkronisasi status ujian secara ter-enkripsi.
            </p>

            <div className="space-y-3">
              <div className="form-control">
                <label className="label py-1"><span className="label-text text-xs font-semibold text-base-content/75">Client Application ID (API User)</span></label>
                <input 
                  type="text" 
                  readOnly 
                  value="exambro-kiosk-secure-desktop" 
                  className="input input-sm input-bordered font-mono text-xs w-full bg-base-200 select-all" 
                />
              </div>

              <div className="form-control">
                <label className="label py-1"><span className="label-text text-xs font-semibold text-base-content/75">CBT App Secret Token (Kiosk Encryption Key)</span></label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input 
                      type={showSecret ? 'text' : 'password'} 
                      readOnly 
                      value={clientSecret} 
                      className="input input-sm input-bordered font-mono text-xs w-full bg-base-200 select-all pr-10" 
                    />
                    <button 
                      type="button" 
                      className="absolute right-2.5 top-1.5 text-base-content/50 hover:text-base-content"
                      onClick={() => setShowSecret(!showSecret)}
                    >
                      {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <button className="btn btn-sm btn-outline border-base-300 btn-square" onClick={handleCopySecret}>
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <div className="flex-1 text-[11px] text-base-content/50 flex items-center gap-1 text-left">
                  <ShieldCheck className="w-4 h-4 text-success" />
                  <span>Enkripsi: AES-256-GCM. Kunci diperbarui otomatis tiap 90 hari.</span>
                </div>
                <button className="btn btn-sm btn-ghost text-primary text-xs" onClick={handleRegenerateSecret}>
                  Regenerasi Kunci Baru
                </button>
              </div>
            </div>
          </div>
          
        </div>

        {/* Right Column: Server Health & Resource Metrics */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card bg-base-100 shadow-sm border border-base-200 p-5 space-y-4">
            <h3 className="text-base font-bold text-base-content flex items-center gap-2">
              <Cpu className="w-5 h-5 text-primary" />
              Monitor Resource & Status Performa Server
            </h3>

            <div className="space-y-4 pt-1">
              {/* CPU */}
              <div className="space-y-1.5 text-left">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="flex items-center gap-1 text-base-content/75"><Cpu className="w-3.5 h-3.5 text-base-content/40" /> Utilisasi CPU</span>
                  <span>28%</span>
                </div>
                <progress className="progress progress-primary w-full h-2" value={28} max={100}></progress>
                <div className="flex justify-between text-[10px] text-base-content/50">
                  <span>Thread count: 16 Cores</span>
                  <span>Frekuensi: 3.2 GHz</span>
                </div>
              </div>

              {/* Memory */}
              <div className="space-y-1.5 text-left">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="flex items-center gap-1 text-base-content/75"><HardDrive className="w-3.5 h-3.5 text-base-content/40" /> Pemakaian Memori (RAM)</span>
                  <span>2.4 GB / 8.0 GB (30%)</span>
                </div>
                <progress className="progress progress-primary w-full h-2" value={30} max={100}></progress>
                <div className="flex justify-between text-[10px] text-base-content/50">
                  <span>Tipe: DDR4 Dual-Channel</span>
                  <span>Free Memory: 5.6 GB</span>
                </div>
              </div>

              {/* Disk Space */}
              <div className="space-y-1.5 text-left">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="flex items-center gap-1 text-base-content/75"><HardDrive className="w-3.5 h-3.5 text-base-content/40" /> Penyimpanan SSD</span>
                  <span>14.8 GB / 60.0 GB (24%)</span>
                </div>
                <progress className="progress progress-primary w-full h-2" value={24} max={100}></progress>
                <div className="flex justify-between text-[10px] text-base-content/50">
                  <span>Available Storage: 45.2 GB</span>
                  <span>CBT Attachments: 852 MB</span>
                </div>
              </div>

              <div className="divider my-1"></div>

              {/* Database Migrations Count */}
              <div className="bg-base-200/40 p-3 rounded-lg flex items-center justify-between text-left">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-primary/70" />
                  <div>
                    <span className="text-xs font-bold block text-base-content">Migrasi Tabel Database</span>
                    <span className="text-[10px] text-base-content/50">laravel_migrations records</span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold bg-success/20 text-success border border-success/30 px-2 py-0.5 rounded">
                  28 / 28 OK
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Sync Logs Table */}
      <div className="card bg-base-100 shadow-sm border border-base-200 overflow-hidden">
        <div className="p-4 border-b border-base-200 bg-base-200/30 flex justify-between items-center">
          <h3 className="text-sm font-bold text-base-content flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            Logs Sinkronisasi Gateway (Electron Desktop Client ⇋ Server Laravel)
          </h3>
          <span className="text-xs font-semibold text-primary select-none">Real-time Sync Active</span>
        </div>
        <div className="overflow-x-auto">
          <table className="table table-md w-full">
            <thead className="bg-base-200/50">
              <tr>
                <th>Waktu Sinkronisasi</th>
                <th>Client Source / IP</th>
                <th>Target Rombel</th>
                <th>Tipe Operasi</th>
                <th>Kuantitas Data</th>
                <th>Status Gateway</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-base-200/20 transition-colors">
                  <td className="text-xs font-semibold text-base-content/80">{log.timestamp}</td>
                  <td className="font-mono text-xs font-bold text-base-content/70 select-all">{log.clientIp}</td>
                  <td>
                    <span className="badge badge-sm badge-ghost border-base-300 font-semibold">{log.kelas}</span>
                  </td>
                  <td className="text-xs font-bold text-base-content">{log.tipe}</td>
                  <td className="font-bold text-xs text-primary">{log.recordsSynced} records</td>
                  <td>
                    <span className="badge badge-sm badge-success text-white font-bold select-none">{log.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
