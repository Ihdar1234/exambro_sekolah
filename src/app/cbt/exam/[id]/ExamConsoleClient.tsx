"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Clock, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowLeft,
  Award
} from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: { [key: string]: string };
  correctOption: string;
}

export default function ExamConsoleClient() {
  const router = useRouter();

  // Mock Questions (Safe ASCII Math Notation)
  const questions: Question[] = [
    {
      id: 1,
      text: "Diketahui fungsi f(x) = 2x^2 + 5x - 7 dan g(x) = 3x - 12. Nilai dari komposisi fungsi (f o g)(2) adalah...",
      options: {
        A: "-31",
        B: "-37",
        C: "-42",
        D: "-49",
        E: "-54"
      },
      correctOption: "A"
    },
    {
      id: 2,
      text: "Suatu barisan geometri memiliki suku kedua = 6 dan suku kelima = 48. Suku ke-delapan barisan geometri tersebut adalah...",
      options: {
        A: "192",
        B: "256",
        C: "384",
        D: "512",
        E: "768"
      },
      correctOption: "C"
    },
    {
      id: 3,
      text: "Sebuah dadu dilemparkan secara bersamaan dengan dua koin logam. Peluang munculnya mata dadu genap prima dan dua gambar pada koin adalah...",
      options: {
        A: "1/24",
        B: "1/12",
        C: "1/8",
        D: "1/6",
        E: "1/4"
      },
      correctOption: "A"
    },
    {
      id: 4,
      text: "Nilai dari limit fungsi aljabar lim (x -> 3) [ (x^2 - 9) / (x^2 - 5x + 6) ] adalah...",
      options: {
        A: "3",
        B: "4",
        C: "6",
        D: "8",
        E: "12"
      },
      correctOption: "C"
    },
    {
      id: 5,
      text: "Nilai rata-rata ulangan harian matematika dari 29 siswa di kelas XII IPA 1 adalah 82. Jika digabungkan dengan nilai Muhammad Fikri yang mengikuti ujian susulan, rata-ratanya berubah menjadi 82.5. Nilai Matematika Muhammad Fikri tersebut adalah...",
      options: {
        A: "85",
        B: "92",
        C: "95",
        D: "97",
        E: "99"
      },
      correctOption: "D"
    }
  ];

  // States
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [doubtfulAnswers, setDoubtfulAnswers] = useState<{ [key: number]: boolean }>({});
  const [timerSeconds, setTimerSeconds] = useState(7185); // 1 jam 59 menit 45 detik
  const [isConfirmSubmitOpen, setIsConfirmSubmitOpen] = useState(false);
  const [isSubmittingSync, setIsSubmittingSync] = useState(false);
  const [examFinished, setExamFinished] = useState(false);
  const [stats, setStats] = useState({ score: 0, correct: 0, total: 5 });

  // Timer Effect
  useEffect(() => {
    if (examFinished) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [examFinished]);

  // Format Timer to HH:MM:SS
  const formatTime = (totalSecs: number) => {
    const hours = Math.floor(totalSecs / 3600);
    const minutes = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (option: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentIndex]: option
    }));
  };

  const toggleDoubtful = () => {
    setDoubtfulAnswers(prev => ({
      ...prev,
      [currentIndex]: !prev[currentIndex]
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleAutoSubmit = () => {
    setExamFinished(true);
    calculateResults();
  };

  const calculateResults = () => {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctOption) {
        correctCount++;
      }
    });
    const finalScore = (correctCount / questions.length) * 100;
    setStats({
      score: finalScore,
      correct: correctCount,
      total: questions.length
    });
  };

  const handleSubmitExam = () => {
    setIsSubmittingSync(true);
    setTimeout(() => {
      setIsSubmittingSync(false);
      setIsConfirmSubmitOpen(false);
      setExamFinished(true);
      calculateResults();
    }, 1800);
  };

  const activeQuestion = questions[currentIndex];

  if (examFinished) {
    /* RESULT / CERTIFICATE VIEW */
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4 bg-slate-900 min-h-screen text-slate-100 relative">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none"></div>

        <div className="card w-full max-w-lg bg-slate-950 border border-slate-800 shadow-2xl rounded-2xl overflow-hidden text-center relative z-10 p-6 sm:p-8 space-y-6">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center border border-emerald-500/20 shadow-lg shadow-emerald-500/10">
              <Award className="w-10 h-10" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Ujian Berhasil Diserahkan!</h2>
            <p className="text-xs text-slate-400">Lembar jawaban ujian digital Anda telah sukses ter-sinkronisasi ke Server Laravel 12.</p>
          </div>

          {/* Certificate Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 text-left">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider text-center">TANDA TERIMA DIGITAL</div>
            
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Nama Lengkap</span>
                <span className="font-bold text-white">Muhammad Fikri</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Kelas / Rombel</span>
                <span className="font-bold text-white">XII IPA 1</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Mata Pelajaran</span>
                <span className="font-bold text-white">Matematika Wajib</span>
              </div>
              <div className="divider border-slate-800 my-1"></div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Jawaban Terisi</span>
                <span className="font-bold text-primary">{Object.keys(selectedAnswers).length} dari 5 Soal</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Status Keamanan</span>
                <span className="badge badge-sm badge-success text-white font-bold flex gap-1 items-center px-2 py-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> SECURE INTEGRITY OK
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-850 text-xs text-slate-400 text-center">
             KiosK Secure Mode akan otomatis tertutup dan logout dalam beberapa saat. Terima kasih telah mengerjakan ujian dengan jujur.
          </div>

          <button 
            onClick={() => router.push('/cbt')} 
            className="btn btn-outline border-slate-800 text-slate-300 btn-sm w-full rounded-lg hover:bg-slate-900"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Kembali ke Portal Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-900 min-h-screen text-slate-200 select-none">
      
      {/* Top Header Bar */}
      <header className="bg-slate-950 border-b border-slate-800/80 px-4 py-3 sticky top-0 z-30 flex flex-col sm:flex-row justify-between items-center gap-3">
        {/* Exam Roster */}
        <div className="flex items-center gap-2.5">
          <span className="bg-primary text-primary-content px-2.5 py-1 rounded font-extrabold text-xs">CBT</span>
          <div>
            <h2 className="text-sm font-bold text-white">Matematika Wajib (XII IPA 1)</h2>
            <p className="text-[10px] text-slate-400">Ujian Akhir Semester • Paket Soal Susulan</p>
          </div>
        </div>

        {/* Live Timer */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-850 px-4 py-1.5 rounded-full shadow-inner">
          <Clock className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-[10px] text-slate-400 font-semibold">Sisa Waktu:</span>
          <span className="font-mono text-sm font-bold text-white tracking-widest">{formatTime(timerSeconds)}</span>
        </div>

        {/* Student Label */}
        <div className="flex items-center gap-2 text-right">
          <div className="hidden sm:block">
            <p className="text-xs font-bold text-white">Muhammad Fikri</p>
            <p className="text-[9px] text-slate-500 font-mono">NISN: 0081234567</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
            MF
          </div>
        </div>
      </header>

      {/* Main Panel Content (Two Columns) */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6 items-stretch">
        
        {/* Left Side: Question Board (9 columns) */}
        <div className="lg:col-span-9 flex flex-col justify-between bg-slate-950 border border-slate-800/80 rounded-2xl p-5 sm:p-6 space-y-6">
          
          <div className="space-y-4">
            {/* Question Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <span className="font-bold text-primary text-sm uppercase">Soal Nomor {currentIndex + 1}</span>
              <div className="flex gap-2">
                {doubtfulAnswers[currentIndex] && (
                  <span className="badge badge-warning text-slate-900 font-bold text-[10px] flex gap-1 items-center py-2 px-2.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> RAGU-RAGU
                  </span>
                )}
                <span className="badge badge-outline border-slate-800 text-[10px] text-slate-400 px-2 py-0.5 rounded">Bobot Soal: 4.0</span>
              </div>
            </div>

            {/* Question Body */}
            <div className="space-y-5">
              <p className="text-sm sm:text-base text-white leading-relaxed font-medium">
                {activeQuestion.text}
              </p>

              {/* Multiple Choice Options */}
              <div className="space-y-3 pt-2">
                {Object.entries(activeQuestion.options).map(([key, val]) => {
                  const isSelected = selectedAnswers[currentIndex] === key;
                  return (
                    <button
                      key={key}
                      onClick={() => handleSelectOption(key)}
                      className={`w-full text-left flex items-center gap-3.5 p-3.5 rounded-xl border transition-all duration-200 ${
                        isSelected
                          ? 'bg-primary/10 border-primary text-white font-bold shadow-lg shadow-primary/5'
                          : 'bg-slate-900/60 border-slate-850 hover:bg-slate-900 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <span className={`w-7 h-7 flex items-center justify-center rounded-lg font-bold text-xs border ${
                        isSelected
                          ? 'bg-primary border-primary text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400'
                      }`}>
                        {key}
                      </span>
                      <span className="text-xs sm:text-sm">{val}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Control Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 border-t border-slate-800/80 pt-5 mt-6">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`btn btn-sm text-xs rounded-lg ${currentIndex === 0 ? 'btn-disabled bg-slate-900 text-slate-600' : 'btn-outline border-slate-800 text-slate-300 hover:bg-slate-900'}`}
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Soal Sebelumnya
            </button>

            {/* Doubtful checkbox trigger */}
            <button
              onClick={toggleDoubtful}
              className={`btn btn-sm text-xs rounded-lg border-amber-500/20 ${
                doubtfulAnswers[currentIndex]
                  ? 'bg-amber-500 text-slate-950 font-bold hover:bg-amber-600'
                  : 'btn-outline text-amber-500 hover:bg-amber-500/10'
              }`}
            >
              <AlertTriangle className="w-4 h-4 mr-1.5" />
              {doubtfulAnswers[currentIndex] ? 'Sudah Ragu-Ragu' : 'Tandai Ragu-Ragu'}
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={handleNext}
                className="btn btn-primary btn-sm text-white font-bold rounded-lg px-5 shadow-lg shadow-primary/10"
              >
                Soal Berikutnya
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            ) : (
              <button
                onClick={() => setIsConfirmSubmitOpen(true)}
                className="btn btn-success btn-sm text-white font-bold rounded-lg px-6 shadow-lg shadow-success/10"
              >
                Selesai & Kumpulkan
                <CheckCircle2 className="w-4 h-4 ml-1" />
              </button>
            )}
          </div>

        </div>

        {/* Right Side: Question Navigator Grid (3 columns) */}
        <div className="lg:col-span-3 bg-slate-950 border border-slate-800/80 rounded-2xl p-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Navigasi Butir Soal
            </h3>

            {/* Question Selector Numbers */}
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = selectedAnswers[idx] !== undefined;
                const isDoubtful = doubtfulAnswers[idx] === true;

                let btnStyles = 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700';
                if (isCurrent) {
                  btnStyles = 'border-primary bg-primary/15 text-primary font-black shadow shadow-primary/20 ring-1 ring-primary';
                } else if (isDoubtful) {
                  btnStyles = 'border-amber-500 bg-amber-500 text-slate-950 font-bold';
                } else if (isAnswered) {
                  btnStyles = 'border-emerald-500 bg-emerald-500 text-white font-bold';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-10 h-10 flex items-center justify-center rounded-lg text-xs font-semibold border transition-all duration-150 ${btnStyles}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Code Legend */}
          <div className="space-y-3 pt-4 border-t border-slate-850">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Keterangan Warna</div>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block"></span>
                <span>Sudah Dijawab</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-amber-500 inline-block"></span>
                <span>Ragu-Ragu</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded border border-primary bg-primary/15 inline-block"></span>
                <span>Sedang Dibuka</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-slate-900 border border-slate-800 inline-block"></span>
                <span>Belum Dibuka</span>
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Confirmation Modal */}
      {isConfirmSubmitOpen && (
        <div className="modal modal-open z-50">
          <div className="modal-box bg-slate-950 border border-slate-800 rounded-2xl max-w-sm text-center space-y-4">
            <div className="flex justify-center text-warning">
              <AlertTriangle className="w-12 h-12" />
            </div>
            <h3 className="font-extrabold text-lg text-white">Akhiri Ujian Sekarang?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Anda masih memiliki sisa waktu. Klik "Ya, Serahkan Ujian" untuk melakukan sinkronisasi data nilai ke Server Laravel. Tindakan ini tidak dapat dibatalkan.
            </p>
            
            <div className="flex gap-2.5 pt-2">
              <button 
                className="btn btn-outline border-slate-800 text-slate-400 btn-sm flex-1" 
                onClick={() => setIsConfirmSubmitOpen(false)}
              >
                Batal
              </button>
              <button 
                className={`btn btn-success text-white btn-sm flex-1 ${isSubmittingSync ? 'btn-disabled bg-slate-800' : ''}`}
                onClick={handleSubmitExam}
              >
                {isSubmittingSync ? (
                  <span className="loading loading-spinner loading-xs"></span>
                ) : (
                  'Ya, Serahkan Ujian'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}