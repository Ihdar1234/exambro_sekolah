"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Users, 
  Key, 
  ArrowRight, 
  Calendar, 
  BookOpen, 
  ShieldAlert, 
  HelpCircle,
  Activity,
  CheckCircle,
  FileCheck
} from 'lucide-react';

export default function CBTLoginPage() {
  const router = useRouter();
  
  // Auth State
  const [nisn, setNisn] = useState('0081234567'); // Default mock student (Muhammad Fikri)
  const [accessCode, setAccessCode] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nisn) {
      setError('Silakan masukkan NISN Anda.');
      return;
    }
    
    setIsLoading(true);
    setError('');

    // Mock validation: Muhammad Fikri's NISN is 0081234567
    setTimeout(() => {
      setIsLoading(false);
      if (nisn === '0081234567') {
        setIsLoggedIn(true);
      } else {
        setError('Kombinasi NISN atau Kode Akses tidak ditemukan pada database.');
      }
    }, 800);
  };

  const handleStartExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      setError('Masukkan token ujian dari pengawas.');
      return;
    }

    if (token.toUpperCase() === 'MTK24X') {
      setIsLoading(true);
      setError('');
      setTimeout(() => {
        setIsLoading(false);
        router.push('/cbt/exam/1');
      }, 1000);
    } else {
      setError('Token Ujian tidak valid atau telah kedaluwarsa. Periksa kembali huruf besar/kecil.');
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 bg-slate-900 min-h-screen relative overflow-hidden select-none">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-500/10 blur-[120px] pointer-events-none"></div>

      {/* Main card */}
      <div className="card w-full max-w-lg bg-slate-950 border border-slate-800 shadow-2xl rounded-2xl overflow-hidden relative z-10">
        
        {/* Brand Bar */}
        <div className="bg-primary p-4 text-primary-content flex items-center justify-between border-b border-primary/20">
          <div className="flex items-center gap-2.5">
            <span className="bg-white text-primary p-1.5 rounded-lg text-xs flex items-center justify-center font-black">EB</span>
            <span className="font-extrabold text-sm tracking-wide">EXAMBROWSER SECURE CBT CLIENT</span>
          </div>
          <span className="badge badge-sm bg-white/20 border-white/20 text-white font-bold tracking-wider rounded flex gap-1 items-center">
            <Activity className="w-3 h-3 animate-pulse" /> KIOSK ACTIVE
          </span>
        </div>

        <div className="card-body p-6 sm:p-8 space-y-6">
          
          {!isLoggedIn ? (
            /* STEP 1: LOGIN FORM */
            <div className="space-y-6">
              <div className="text-center space-y-1.5">
                <h2 className="text-2xl font-bold text-white tracking-tight">Otentikasi Peserta Ujian</h2>
                <p className="text-xs text-slate-400">Silakan masukkan Nomor Induk Siswa Nasional (NISN) beserta kode akses ujian Anda.</p>
              </div>

              {error && (
                <div className="alert alert-error text-xs rounded-xl flex gap-2 text-white bg-error/90 font-medium py-3 border-error">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-bold text-slate-400 text-xs uppercase tracking-wider">NISN (Nomor Induk Siswa)</span></label>
                  <div className="relative">
                    <Users className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
                    <input 
                      type="text" 
                      required
                      placeholder="Masukkan 10 digit NISN Anda"
                      className="input input-sm input-bordered pl-10 w-full font-mono text-sm tracking-widest rounded-lg bg-slate-900 border-slate-800 text-white focus:border-primary"
                      value={nisn}
                      onChange={(e) => setNisn(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-bold text-slate-400 text-xs uppercase tracking-wider">Kode Akses / Sandi</span></label>
                  <div className="relative">
                    <Key className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
                    <input 
                      type="password" 
                      placeholder="Masukkan kode sandi akun"
                      className="input input-sm input-bordered pl-10 w-full rounded-lg bg-slate-900 border-slate-800 text-white focus:border-primary"
                      value={accessCode}
                      onChange={(e) => setAccessCode(e.target.value)}
                    />
                  </div>
                </div>

                <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-[10px] text-slate-400 leading-relaxed">
                  <span className="font-semibold text-slate-300 block mb-1">Catatan Akun Ujian:</span>
                  Password default adalah nomor NISN Anda sendiri. Jika gagal masuk, silakan hubungi pengawas ruangan untuk melakukan sinkronisasi ulang data master.
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary btn-sm w-full text-white font-bold rounded-lg shadow-lg shadow-primary/20 ${isLoading ? 'btn-disabled bg-slate-800' : ''}`}
                >
                  {isLoading ? (
                    <span className="loading loading-spinner loading-xs"></span>
                  ) : (
                    <>
                      Masuk ke Portal CBT
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            /* STEP 2: VERIFICATION & TOKEN FORM */
            <div className="space-y-6">
              <div className="text-center space-y-1.5">
                <h2 className="text-2xl font-bold text-white tracking-tight">Konfirmasi Identitas & Token</h2>
                <p className="text-xs text-slate-400">Verifikasi kartu peserta Anda di bawah ini dan masukkan token ruangan.</p>
              </div>

              {error && (
                <div className="alert alert-error text-xs rounded-xl flex gap-2 text-white bg-error/90 font-medium py-3 border-error">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Participant Card (Identity) */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute right-4 top-4 opacity-10">
                  <FileCheck className="w-20 h-20 text-white" />
                </div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">Kartu Peserta CBT</div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-base text-white">Muhammad Fikri</h3>
                      <p className="text-xs text-slate-400 font-mono">NISN: 0081234567</p>
                    </div>
                    <span className="badge badge-sm badge-outline border-primary/30 text-primary font-bold">XII IPA 1</span>
                  </div>
                  
                  <div className="divider my-1 border-slate-800/80"></div>
                  
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="space-y-0.5">
                      <span className="text-[9.5px] uppercase font-semibold text-slate-500 block">Jadwal Ujian</span>
                      <span className="font-bold text-white flex items-center gap-1"><BookOpen className="w-3.5 h-3.5 text-primary" /> UAS Matematika Wajib</span>
                    </div>
                    <div className="space-y-0.5 text-right">
                      <span className="text-[9.5px] uppercase font-semibold text-slate-500 block">Pelaksanaan</span>
                      <span className="font-bold text-white flex items-center gap-1 justify-end"><Calendar className="w-3.5 h-3.5 text-primary" /> Hari Ini, 07:30</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Token Input Form */}
              <form onSubmit={handleStartExam} className="space-y-5">
                <div className="form-control text-center">
                  <label className="label justify-center py-1">
                    <span className="label-text font-bold text-slate-400 text-xs uppercase tracking-wider">Masukkan Token Ujian</span>
                  </label>
                  <input 
                    type="text" 
                    required
                    placeholder="T O K E N" 
                    maxLength={6}
                    className="input input-lg input-bordered w-full text-center font-bold tracking-widest text-2xl uppercase rounded-xl bg-slate-900 border-slate-800 text-primary focus:border-primary focus:bg-slate-900/90"
                    value={token}
                    onChange={(e) => setToken(e.target.value.toUpperCase())}
                  />
                  <label className="label justify-center py-1">
                    <span className="label-text-alt text-[10px] text-slate-400 flex items-center gap-1">
                      <HelpCircle className="w-3 h-3 text-primary" /> Token terdiri dari 6 karakter huruf kapital/angka acak.
                    </span>
                  </label>
                </div>

                <div className="flex gap-2.5">
                  <button 
                    type="button" 
                    className="btn btn-sm btn-outline border-slate-800 text-slate-400 rounded-lg flex-1"
                    onClick={() => {
                      setIsLoggedIn(false);
                      setToken('');
                      setError('');
                    }}
                  >
                    Batal Masuk
                  </button>
                  <button 
                    type="submit" 
                    className={`btn btn-primary btn-sm text-white font-bold rounded-lg px-6 flex-[2] shadow-lg shadow-primary/20 ${isLoading ? 'btn-disabled bg-slate-800' : ''}`}
                  >
                    {isLoading ? (
                      <span className="loading loading-spinner loading-xs"></span>
                    ) : (
                      <>
                        Mulai Mengerjakan Ujian
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
        
        {/* Footer info bar */}
        <div className="bg-slate-950 p-4 border-t border-slate-900 text-center text-[10px] text-slate-500 font-mono">
          <span>Client OS: Windows Desktop • Secure App Container v1.2.0</span>
        </div>
      </div>
    </div>
  );
}
