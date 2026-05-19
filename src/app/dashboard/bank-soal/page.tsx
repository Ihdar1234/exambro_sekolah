"use client";

import { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  BookOpen, 
  FileText, 
  HelpCircle, 
  User, 
  Trash2, 
  Edit3, 
  ChevronRight, 
  Settings,
  X,
  ArrowLeft,
  UploadCloud,
  Download,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
  List,
  Save,
  Check,
  Image as ImageIcon
} from 'lucide-react';

interface BankSoal {
  id: string;
  namaPaket: string;
  mapel: string;
  kelas: string;
  pembuat: string;
  soalPG: number;
  soalEssay: number;
  kesulitan: {
    mudah: number;
    sedang: number;
    sulit: number;
  };
  colorTheme: string;
}

interface Question {
  id: string;
  text: string;
  type: 'PG' | 'PGK' | 'TF' | 'Essay';
  options?: {
    A: string;
    B: string;
    C: string;
    D: string;
    E: string;
  };
  correctOption?: string; // For PG, TF
  correctOptions?: string[]; // For PGK
  imageUrl?: string; // Image attached to the question
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
}

export default function BankSoalPage() {
  const [banks, setBanks] = useState<BankSoal[]>([
    {
      id: '1',
      namaPaket: 'Bank Soal Utama Matematika XII',
      mapel: 'Matematika',
      kelas: 'XII IPA / IPS',
      pembuat: 'Drs. Hermawan',
      soalPG: 5,
      soalEssay: 2,
      kesulitan: { mudah: 30, sedang: 50, sulit: 20 },
      colorTheme: 'from-blue-500 to-indigo-600'
    },
    {
      id: '2',
      namaPaket: 'Latihan UTBK Bahasa Inggris',
      mapel: 'Bahasa Inggris',
      kelas: 'XII Semua Jurusan',
      pembuat: 'Siti Rahma, M.Pd.',
      soalPG: 12,
      soalEssay: 3,
      kesulitan: { mudah: 20, sedang: 60, sulit: 20 },
      colorTheme: 'from-emerald-500 to-teal-600'
    },
    {
      id: '3',
      namaPaket: 'Soal UTS Fisika Kelas XI',
      mapel: 'Fisika',
      kelas: 'XI IPA',
      pembuat: 'Budi Santoso, S.Si.',
      soalPG: 8,
      soalEssay: 2,
      kesulitan: { mudah: 15, sedang: 55, sulit: 30 },
      colorTheme: 'from-amber-500 to-orange-600'
    }
  ]);

  // Main UI state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMapelFilter, setSelectedMapelFilter] = useState('Semua');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBankForQuestions, setSelectedBankForQuestions] = useState<BankSoal | null>(null);
  const [activeTab, setActiveTab] = useState<'daftar' | 'import'>('daftar');

  // Form State for creating/editing packages
  const [newNama, setNewNama] = useState('');
  const [newMapel, setNewMapel] = useState('Matematika');
  const [newKelas, setNewKelas] = useState('');
  const [newPembuat, setNewPembuat] = useState('');
  const [newPG, setNewPG] = useState(40);
  const [newEssay, setNewEssay] = useState(10);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Manage Questions State (Dynamic for the selected package)
  const [questions, setQuestions] = useState<{ [bankId: string]: Question[] }>({
    '1': [
      {
        id: '1',
        text: "Diketahui fungsi f(x) = 2x^2 + 5x - 7 dan g(x) = 3x - 12. Nilai dari komposisi fungsi (f o g)(2) adalah...",
        type: 'PG',
        options: { A: "-31", B: "-37", C: "-42", D: "-49", E: "-54" },
        correctOption: 'A',
        difficulty: 'Sedang'
      },
      {
        id: '2',
        text: "Suatu barisan geometri memiliki suku kedua = 6 dan suku kelima = 48. Suku ke-delapan barisan geometri tersebut adalah...",
        type: 'PG',
        options: { A: "192", B: "256", C: "384", D: "512", E: "768" },
        correctOption: 'C',
        difficulty: 'Mudah'
      },
      {
        id: '3',
        text: "Perhatikan diagram struktur sel berikut. Manakah organel sel yang berfungsi untuk respirasi seluler penghasil energi ATP?",
        type: 'PG',
        options: { A: "Mitokondria", B: "Ribosom", C: "Kloroplas", D: "Badan Golgi", E: "Lisosom" },
        correctOption: 'A',
        imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=500',
        difficulty: 'Sedang'
      }
    ],
    '2': [
      {
        id: '1',
        text: "Which of the following is the most suitable title for the passage above?",
        type: 'PG',
        options: { A: "The Economic Evolution", B: "A Journey into space", C: "Modern Communication Systems", D: "Traditional Farming Habits", E: "Cognitive Neurobiology" },
        correctOption: 'A',
        difficulty: 'Sedang'
      }
    ]
  });

  // Manual Question creation form
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [qText, setQText] = useState('');
  const [qType, setQType] = useState<'PG' | 'PGK' | 'TF' | 'Essay'>('PG');
  const [qDiff, setQDiff] = useState<'Mudah' | 'Sedang' | 'Sulit'>('Sedang');
  
  // Options values
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qOptE, setQOptE] = useState('');
  
  // Keys values
  const [qCorrect, setQCorrect] = useState('A'); // Single choice (PG, TF)
  const [qCorrects, setQCorrects] = useState<string[]>([]); // Multi choice (PGK)
  const [qImageUrl, setQImageUrl] = useState(''); // Image Url attachment

  const [isEditingQuestion, setIsEditingQuestion] = useState(false);
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);

  // File Upload states (Excel/Word Import)
  const [dragActive, setDragActive] = useState(false);
  const [importingFile, setImportingFile] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [parsedPreview, setParsedPreview] = useState<Question[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const mapelList = ['Semua', 'Matematika', 'Bahasa Inggris', 'Fisika', 'Kimia', 'Biologi', 'Sejarah'];
  const gradients = [
    'from-blue-500 to-indigo-600',
    'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-600',
    'from-rose-500 to-pink-600',
    'from-violet-500 to-purple-600',
    'from-cyan-500 to-sky-600'
  ];

  // Preset educational diagrams library
  const imagePresets = [
    { name: "Tanpa Gambar", url: "" },
    { name: "Anatomi Sel Organik (Biologi)", url: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=500" },
    { name: "Diagram Sudut Geometri (Matematika)", url: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=500" },
    { name: "Peta Molekul Benzena (Kimia)", url: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=500" },
    { name: "Grafik Gelombang Magnet (Fisika)", url: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=500" }
  ];

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Trigger Client-side download of highly editable CSV Template (with BOM and sep=; for instant Microsoft Excel Column Mapping)
  const downloadExcelTemplate = () => {
    const csvContent = "\ufeffsep=;\n"
      + "NO;TIPE SOAL;BUTIR PERTANYAAN;OPSI A;OPSI B;OPSI C;OPSI D;OPSI E;KUNCI JAWABAN;KESULITAN;URL GAMBAR\n"
      + "1;PG;\"Diketahui fungsi f(x) = 2x^2 + 5x - 7. Nilai f(2) adalah...\";31;37;11;-31;-37;A;Sedang;\n"
      + "2;PGK;\"Pilihlah bilangan prima di bawah ini!\";2;3;4;5;6;\"A,B,D\";Mudah;\n"
      + "3;TF;\"Proton bermuatan listrik positif.\";Benar;Salah;;;;A;Mudah;\n"
      + "4;Essay;\"Jelaskan dampak pemanasan global bagi lingkungan!\";;;;;;;Sulit;\n"
      + "5;PG;\"Berdasarkan gambar struktur anatomi sel di samping, manakah yang merupakan organel sel pernapasan?\";Mitokondria;Ribosom;Dinding Sel;Kloroplas;Nukleus;A;Sedang;https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=500\n";
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "Template_Soal_CBT_Excel.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    triggerToast("Template Excel (CSV) diunduh! Siap diedit di Microsoft Excel.");
  };

  // Trigger Client-side download of Word (Beautifully Structured MS Word Table format with TAB row generator)
  const downloadWordTemplate = () => {
    const htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <title>Template Soal CBT</title>
        <style>
          body { font-family: Arial, sans-serif; font-size: 11pt; margin: 20px; }
          h2 { color: #1e3a8a; border-bottom: 2px solid #1e3a8a; padding-bottom: 5px; }
          .instructions { background-color: #f3f4f6; border-left: 4px solid #3b82f6; padding: 12px; margin-bottom: 20px; font-size: 9.5pt; color: #374151; border-radius: 4px; }
          table { border-collapse: collapse; width: 100%; margin-top: 15px; }
          th { background-color: #1e3a8a; color: white; border: 1px solid #cbd5e1; padding: 10px; font-size: 9.5pt; text-align: left; }
          td { border: 1px solid #cbd5e1; padding: 8px; font-size: 9pt; }
          .tip { font-size: 8.5pt; color: #6b7280; font-style: italic; margin-top: 8px; }
        </style>
      </head>
      <body>
        <h2>TEMPLATE BUTIR SOAL CBT - EXAMBROW (WORD)</h2>
        
        <div class="instructions">
          <strong>💡 PANDUAN MENGEDIT & MENAMBAHKAN SOAL:</strong>
          <ul>
            <li><strong>Tipe Soal</strong>: Isi dengan kode <strong>PG</strong>, <strong>PGK</strong>, <strong>TF</strong>, atau <strong>Essay</strong>.</li>
            <li><strong>Kunci Jawaban</strong>: Isi dengan huruf opsi benar (misal: <strong>A</strong> atau <strong>A,B,D</strong> untuk PGK).</li>
            <li><strong>Menambahkan Soal Baru</strong>: Tempatkan kursor Anda di kolom terakhir baris terakhir, lalu tekan tombol <strong>TAB</strong> di keyboard Anda untuk membuat baris baru otomatis!</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 5%;">NO</th>
              <th style="width: 10%;">TIPE SOAL</th>
              <th style="width: 35%;">BUTIR PERTANYAAN</th>
              <th style="width: 10%;">OPSI A</th>
              <th style="width: 10%;">OPSI B</th>
              <th style="width: 10%;">OPSI C</th>
              <th style="width: 10%;">OPSI D</th>
              <th style="width: 10%;">OPSI E</th>
              <th style="width: 8%;">KUNCI</th>
              <th style="width: 10%;">KESULITAN</th>
              <th style="width: 12%;">URL GAMBAR</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>PG</td>
              <td>Diketahui fungsi f(x) = 2x^2 + 5x - 7. Nilai f(2) adalah...</td>
              <td>31</td>
              <td>37</td>
              <td>11</td>
              <td>-31</td>
              <td>-37</td>
              <td>A</td>
              <td>Sedang</td>
              <td></td>
            </tr>
            <tr>
              <td>2</td>
              <td>PGK</td>
              <td>Pilihlah bilangan prima di bawah ini!</td>
              <td>2</td>
              <td>3</td>
              <td>4</td>
              <td>5</td>
              <td>6</td>
              <td>A,B,D</td>
              <td>Mudah</td>
              <td></td>
            </tr>
            <tr>
              <td>3</td>
              <td>TF</td>
              <td>Proton bermuatan listrik positif.</td>
              <td>Benar</td>
              <td>Salah</td>
              <td></td>
              <td></td>
              <td></td>
              <td>A</td>
              <td>Mudah</td>
              <td></td>
            </tr>
            <tr>
              <td>4</td>
              <td>Essay</td>
              <td>Jelaskan proses terjadinya pemanasan global!</td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td>Sulit</td>
              <td></td>
            </tr>
          </tbody>
        </table>
        <p class="tip">*Klik sel kosong di kolom paling kanan baris ke-4, lalu tekan tombol <strong>TAB</strong> untuk menambah soal ke-5, ke-6, dst.</p>
      </body>
      </html>
    `;
    const blob = new Blob(['\ufeff' + htmlContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "Template_Soal_CBT_Word.doc");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    triggerToast("Template Word diunduh! Siap dibuka dan diedit di Microsoft Word.");
  };

  const handleEdit = (b: BankSoal) => {
    setNewNama(b.namaPaket);
    setNewMapel(b.mapel);
    setNewKelas(b.kelas);
    setNewPembuat(b.pembuat);
    setNewPG(b.soalPG);
    setNewEssay(b.soalEssay);
    setIsEditing(true);
    setEditingId(b.id);
    setIsModalOpen(true);
  };

  const handleCreateBank = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNama || !newKelas || !newPembuat) return;

    if (isEditing && editingId) {
      setBanks(banks.map(b => b.id === editingId ? {
        ...b,
        namaPaket: newNama,
        mapel: newMapel,
        kelas: newKelas,
        pembuat: newPembuat,
        soalPG: Number(newPG),
        soalEssay: Number(newEssay)
      } : b));
      triggerToast('Berhasil memperbarui paket bank soal!');
    } else {
      const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
      const newBank: BankSoal = {
        id: (banks.length + 1).toString(),
        namaPaket: newNama,
        mapel: newMapel,
        kelas: newKelas,
        pembuat: newPembuat,
        soalPG: Number(newPG),
        soalEssay: Number(newEssay),
        kesulitan: { mudah: 30, sedang: 50, sulit: 20 },
        colorTheme: randomGradient
      };
      setBanks([newBank, ...banks]);
      triggerToast('Berhasil membuat paket bank soal baru!');
    }

    setIsModalOpen(false);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus bank soal ini? Semua butir soal di dalamnya akan terhapus secara permanen.')) {
      setBanks(banks.filter(b => b.id !== id));
      triggerToast('Bank soal berhasil dihapus.');
    }
  };

  const filteredBanks = useMemo(() => {
    return banks.filter(b => {
      const matchesSearch = b.namaPaket.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            b.pembuat.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            b.mapel.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMapel = selectedMapelFilter === 'Semua' ? true : b.mapel === selectedMapelFilter;
      return matchesSearch && matchesMapel;
    });
  }, [banks, searchTerm, selectedMapelFilter]);

  const stats = useMemo(() => {
    let pg = 0;
    let essay = 0;
    banks.forEach(b => {
      pg += b.soalPG;
      essay += b.soalEssay;
    });
    return {
      totalPaket: banks.length,
      totalSoal: pg + essay,
      pgCount: pg,
      essayCount: essay
    };
  }, [banks]);

  // Manage Question actions
  const handleOpenKelolaSoal = (bank: BankSoal) => {
    setSelectedBankForQuestions(bank);
    setActiveTab('daftar');
    setParsedPreview([]);
    setImportingFile(null);
  };

  const handleCreateOrEditQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBankForQuestions) return;

    const bankId = selectedBankForQuestions.id;
    const activeQuestionsList = questions[bankId] || [];

    const generatedQuestion: Question = {
      id: isEditingQuestion && editingQuestionId ? editingQuestionId : (activeQuestionsList.length + 1).toString(),
      text: qText,
      type: qType,
      difficulty: qDiff,
      imageUrl: qImageUrl || undefined,
      options: qType !== 'Essay' ? {
        A: qType === 'TF' ? 'Benar' : qOptA,
        B: qType === 'TF' ? 'Salah' : qOptB,
        C: qType === 'TF' ? '' : qOptC,
        D: qType === 'TF' ? '' : qOptD,
        E: qType === 'TF' ? '' : qOptE
      } : undefined,
      correctOption: qType !== 'PGK' ? qCorrect : undefined,
      correctOptions: qType === 'PGK' ? qCorrects : undefined
    };

    if (isEditingQuestion && editingQuestionId) {
      // Edit mode
      const updatedList = activeQuestionsList.map(q => q.id === editingQuestionId ? generatedQuestion : q);
      setQuestions({ ...questions, [bankId]: updatedList });
      triggerToast('Berhasil mengubah butir soal!');
    } else {
      // Create mode
      setQuestions({ ...questions, [bankId]: [generatedQuestion, ...activeQuestionsList] });

      // Update counters in bank list
      setBanks(banks.map(b => b.id === bankId ? {
        ...b,
        soalPG: qType !== 'Essay' ? b.soalPG + 1 : b.soalPG,
        soalEssay: qType === 'Essay' ? b.soalEssay + 1 : b.soalEssay
      } : b));

      triggerToast('Berhasil menambah butir soal baru!');
    }

    setIsQuestionModalOpen(false);
    setIsEditingQuestion(false);
    setEditingQuestionId(null);
  };

  const handleDeleteQuestion = (qId: string) => {
    if (!selectedBankForQuestions) return;
    if (confirm('Apakah Anda yakin ingin menghapus butir soal ini?')) {
      const bankId = selectedBankForQuestions.id;
      const targetQ = (questions[bankId] || []).find(q => q.id === qId);
      
      setQuestions({
        ...questions,
        [bankId]: (questions[bankId] || []).filter(q => q.id !== qId)
      });

      if (targetQ) {
        setBanks(banks.map(b => b.id === bankId ? {
          ...b,
          soalPG: targetQ.type !== 'Essay' ? Math.max(0, b.soalPG - 1) : b.soalPG,
          soalEssay: targetQ.type === 'Essay' ? Math.max(0, b.soalEssay - 1) : b.soalEssay
        } : b));
      }
      triggerToast('Butir soal berhasil dihapus.');
    }
  };

  const handleEditQuestionClick = (q: Question) => {
    setQText(q.text);
    setQType(q.type);
    setQDiff(q.difficulty);
    setQImageUrl(q.imageUrl || '');
    if (q.options) {
      setQOptA(q.options.A);
      setQOptB(q.options.B);
      setQOptC(q.options.C);
      setQOptD(q.options.D);
      setQOptE(q.options.E);
    }
    setQCorrect(q.correctOption || 'A');
    setQCorrects(q.correctOptions || []);
    setIsEditingQuestion(true);
    setEditingQuestionId(q.id);
    setIsQuestionModalOpen(true);
  };

  // Mock File Drag & Drop Handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleSimulateImport = (fileType: 'excel' | 'word', fileName?: string) => {
    setIsUploading(true);
    setUploadProgress(0);
    setImportingFile(fileName || (fileType === 'excel' ? 'Template_Soal_IPA_XII.xlsx' : 'Bank_Soal_English_UAS.docx'));

    // Simulate parsing progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          
          // Generate Mock Parsed Questions covering ALL requested types (PG, PGK, TF, Essay, Gambar)
          setParsedPreview([
            {
              id: '101',
              text: "Pernyataan yang tepat mengenai hukum kekekalan energi mekanik adalah...",
              type: 'PG',
              options: {
                A: "Energi mekanik bernilai nol saat gerak jatuh bebas",
                B: "Jumlah energi kinetik dan energi potensial selalu konstan jika tidak ada gaya luar",
                C: "Energi kinetik selalu berbanding lurus dengan tinggi benda",
                D: "Energi potensial selalu bernilai maksimum di titik terendah",
                E: "Gaya gesek meningkatkan total energi mekanik sistem"
              },
              correctOption: 'B',
              difficulty: 'Sedang'
            },
            {
              id: '102',
              text: "Pilihlah unsur-unsur kimia berikut yang tergolong dalam kelompok Gas Mulia (Noble Gases)!",
              type: 'PGK',
              options: {
                A: "Helium (He)",
                B: "Neon (Ne)",
                C: "Oksigen (O2)",
                D: "Argon (Ar)",
                E: "Nitrogen (N2)"
              },
              correctOptions: ['A', 'B', 'D'],
              difficulty: 'Sedang'
            },
            {
              id: '103',
              text: "Negara Kesatuan Republik Indonesia diproklamasikan merdeka pada tanggal 17 Agustus 1945.",
              type: 'TF',
              options: {
                A: "Benar",
                B: "Salah",
                C: "",
                D: "",
                E: ""
              },
              correctOption: 'A',
              difficulty: 'Mudah'
            },
            {
              id: '104',
              text: "Berdasarkan gambar struktur anatomi sel di samping, organel yang ditunjuk berfungsi sebagai pabrik respirasi seluler.",
              type: 'PG',
              options: {
                A: "Mitokondria",
                B: "Nukleolus",
                C: "Kloroplas",
                D: "Vakuola",
                E: "Badan Golgi"
              },
              correctOption: 'A',
              imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=500",
              difficulty: 'Sedang'
            },
            {
              id: '105',
              text: "Jelaskan proses siklus air (hidrologi) beserta tahapan kondensasi dan presipitasi secara rinci!",
              type: 'Essay',
              difficulty: 'Sulit'
            }
          ]);
          triggerToast('Berhasil membaca 5 butir soal dengan tipe PG, PGK, Benar/Salah, Gambar & Essay!');
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  const handleMergeImportedQuestions = () => {
    if (!selectedBankForQuestions || parsedPreview.length === 0) return;

    const bankId = selectedBankForQuestions.id;
    const activeQuestionsList = questions[bankId] || [];
    
    const sanitizedImport = parsedPreview.map((q, idx) => ({
      ...q,
      id: `imp-${activeQuestionsList.length + idx + 1}`
    }));

    setQuestions({
      ...questions,
      [bankId]: [...sanitizedImport, ...activeQuestionsList]
    });

    let pgAdded = 0;
    let essayAdded = 0;
    sanitizedImport.forEach(q => {
      if (q.type === 'Essay') essayAdded++;
      else pgAdded++;
    });

    setBanks(banks.map(b => b.id === bankId ? {
      ...b,
      soalPG: b.soalPG + pgAdded,
      soalEssay: b.soalEssay + essayAdded
    } : b));

    triggerToast(`Sukses menggabungkan ${sanitizedImport.length} soal masal ke dalam paket!`);
    setParsedPreview([]);
    setImportingFile(null);
    setActiveTab('daftar');
  };

  const togglePGKCorrectOption = (opt: string) => {
    if (qCorrects.includes(opt)) {
      setQCorrects(qCorrects.filter(k => k !== opt));
    } else {
      setQCorrects([...qCorrects, opt]);
    }
  };

  const activeQuestionsList = selectedBankForQuestions ? (questions[selectedBankForQuestions.id] || []) : [];

  return (
    <div className="space-y-6 relative pb-16">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="toast toast-top toast-end z-50">
          <div className="alert alert-success shadow-lg text-white flex gap-2 rounded-xl text-xs font-semibold py-3">
            <CheckCircle className="w-4 h-4" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {selectedBankForQuestions === null ? (
        /* ================= MAIN PANEL VIEW ================= */
        <>
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-base-content flex items-center gap-2">
                <BookOpen className="w-8 h-8 text-primary" />
                Bank Soal
              </h1>
              <p className="text-base-content/70 mt-1">Kelola bank soal, butir pertanyaan ujian, dan komposisi tingkat kesulitan.</p>
            </div>
            <button className="btn btn-primary text-white shadow-md shadow-primary/20" onClick={() => {
              setNewNama('');
              setNewKelas('');
              setNewPembuat('');
              setNewPG(40);
              setNewEssay(10);
              setIsEditing(false);
              setEditingId(null);
              setIsModalOpen(true);
            }}>
              <Plus className="w-5 h-5 mr-1" />
              Buat Paket Baru
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-primary/50 transition-colors">
              <div className="p-3 bg-base-200 text-base-content rounded-xl">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <div className="text-base-content/60 text-xs font-semibold uppercase">Total Paket</div>
                <div className="text-2xl font-bold">{stats.totalPaket}</div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-primary/50 transition-colors">
              <div className="p-3 bg-base-200 text-base-content rounded-xl">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <div className="text-base-content/60 text-xs font-semibold uppercase">Butir Pertanyaan</div>
                <div className="text-2xl font-bold text-primary">{stats.totalSoal}</div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-success/50 transition-colors">
              <div className="p-3 bg-success/10 text-success rounded-xl">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <div className="text-base-content/60 text-xs font-semibold uppercase">Objektif (PG/PGK/TF)</div>
                <div className="text-2xl font-bold text-success">{stats.pgCount}</div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-sm border border-base-200 p-4 flex flex-row items-center gap-4 hover:border-info/50 transition-colors">
              <div className="p-3 bg-info/10 text-info rounded-xl">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <div className="text-base-content/60 text-xs font-semibold uppercase">Uraian / Essay</div>
                <div className="text-2xl font-bold text-info">{stats.essayCount}</div>
              </div>
            </div>
          </div>

          {/* Filter and Search */}
          <div className="card bg-base-100 shadow-sm border border-base-200 p-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
                {mapelList.map((filter) => (
                  <button
                    key={filter}
                    className={`btn btn-sm ${
                      selectedMapelFilter === filter ? 'btn-primary text-white shadow-sm' : 'btn-ghost text-base-content/80'
                    }`}
                    onClick={() => setSelectedMapelFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-base-content/40" />
                <input
                  type="text"
                  placeholder="Cari paket soal atau guru..."
                  className="input input-sm input-bordered pl-9 w-full rounded-lg"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Subject Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBanks.length > 0 ? (
              filteredBanks.map((b) => (
                <div key={b.id} className="card bg-base-100 shadow-md hover:shadow-xl border border-base-200 overflow-hidden flex flex-col group transition-all duration-300">
                  {/* Card Banner */}
                  <div className={`h-24 bg-gradient-to-r ${b.colorTheme} p-4 flex flex-col justify-between text-white relative`}>
                    <div className="absolute right-3 top-3 opacity-15 group-hover:scale-110 transition-transform duration-300">
                      <BookOpen className="w-16 h-16 text-white" />
                    </div>
                    <span className="badge bg-white/20 border-white/20 text-white font-medium text-xs py-1.5 px-2.5 rounded-full select-none">{b.mapel}</span>
                    <span className="text-xs font-semibold bg-black/25 w-max px-2.5 py-0.5 rounded-full mt-1">Kelas: {b.kelas}</span>
                  </div>

                  {/* Card Body */}
                  <div className="card-body p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="card-title text-base font-bold text-base-content leading-snug group-hover:text-primary transition-colors cursor-pointer">{b.namaPaket}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-base-content/50 mt-2">
                        <User className="w-3.5 h-3.5" />
                        <span>Oleh: <span className="font-semibold text-base-content/75">{b.pembuat}</span></span>
                      </div>

                      <div className="divider my-3"></div>

                      {/* Question Stats */}
                      <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                        <div className="bg-base-200/50 p-2 rounded-lg flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-success"></span>
                          <span className="font-semibold text-base-content/80">{b.soalPG} Objektif</span>
                        </div>
                        <div className="bg-base-200/50 p-2 rounded-lg flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-info"></span>
                          <span className="font-semibold text-base-content/80">{b.soalEssay} Essay</span>
                        </div>
                      </div>

                      {/* Difficulty levels */}
                      <div className="space-y-1.5 mb-4">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-base-content/50">Tingkat Kesulitan</span>
                          <span className="font-bold text-base-content/85">{(b.soalPG + b.soalEssay)} Soal</span>
                        </div>
                        <div className="w-full bg-base-200 h-2.5 rounded-full overflow-hidden flex">
                          <div className="h-full bg-success" style={{ width: `${b.kesulitan.mudah}%` }} title={`Mudah: ${b.kesulitan.mudah}%`}></div>
                          <div className="h-full bg-warning" style={{ width: `${b.kesulitan.sedang}%` }} title={`Sedang: ${b.kesulitan.sedang}%`}></div>
                          <div className="h-full bg-error" style={{ width: `${b.kesulitan.sulit}%` }} title={`Sulit: ${b.kesulitan.sulit}%`}></div>
                        </div>
                        <div className="flex justify-between text-[10px] text-base-content/55 font-medium px-0.5">
                          <span className="text-success">Mudah {b.kesulitan.mudah}%</span>
                          <span className="text-warning">Sedang {b.kesulitan.sedang}%</span>
                          <span className="text-error">Sulit {b.kesulitan.sulit}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="flex items-center justify-between border-t border-base-200 pt-3.5 mt-2">
                      <div className="flex gap-1.5">
                        <button className="btn btn-ghost btn-xs btn-square text-base-content/50 hover:text-primary" onClick={() => handleEdit(b)}>
                          <Settings className="w-3.5 h-3.5" />
                        </button>
                        <button className="btn btn-ghost btn-xs btn-square text-base-content/50 hover:text-error" onClick={() => handleDelete(b.id)}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button 
                        onClick={() => handleOpenKelolaSoal(b)}
                        className="btn btn-sm btn-primary text-white text-xs px-3 shadow-sm hover:shadow-md group/btn"
                      >
                        Kelola Soal
                        <ChevronRight className="w-3.5 h-3.5 ml-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-16 card bg-base-100 shadow-sm border border-base-200">
                <BookOpen className="w-16 h-16 mx-auto mb-3 text-base-content/20" />
                <h3 className="text-lg font-bold text-base-content/75">Paket Soal Tidak Ditemukan</h3>
                <p className="text-sm text-base-content/50 mt-1">Silakan coba kata kunci lain atau filter mata pelajaran yang berbeda.</p>
              </div>
            )}
          </div>
        </>
      ) : (
        /* ================= SUB-PANEL: KELOLA SOAL & IMPORT ================= */
        <div className="space-y-6">
          
          {/* Breadcrumb Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-base-200 pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                <span className="hover:text-primary cursor-pointer" onClick={() => setSelectedBankForQuestions(null)}>Bank Soal</span>
                <ChevronRight className="w-3 h-3 text-slate-400" />
                <span>Kelola Soal</span>
              </div>
              <h2 className="text-2xl font-bold text-base-content flex items-center gap-2">
                <span className={`w-3.5 h-3.5 rounded-full bg-gradient-to-r ${selectedBankForQuestions.colorTheme} inline-block`}></span>
                {selectedBankForQuestions.namaPaket}
              </h2>
              <p className="text-xs text-base-content/60">
                Mata Pelajaran: <span className="font-bold text-base-content">{selectedBankForQuestions.mapel}</span> • Kelas: <span className="font-bold text-base-content">{selectedBankForQuestions.kelas}</span> • Pengajar: <span className="font-bold text-base-content">{selectedBankForQuestions.pembuat}</span>
              </p>
            </div>
            
            <button 
              onClick={() => setSelectedBankForQuestions(null)}
              className="btn btn-sm btn-outline border-slate-300 text-slate-600 rounded-lg"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5" /> Kembali ke Bank Soal
            </button>
          </div>

          {/* Sub-Panel Tabs Navigation */}
          <div className="flex border-b border-base-200 gap-1 bg-base-100 p-1.5 rounded-xl border w-max">
            <button
              onClick={() => setActiveTab('daftar')}
              className={`btn btn-sm rounded-lg border-0 ${activeTab === 'daftar' ? 'btn-primary text-white shadow-sm' : 'btn-ghost text-slate-600'}`}
            >
              <List className="w-4 h-4 mr-1.5" /> Daftar Soal Aktif ({activeQuestionsList.length})
            </button>
            <button
              onClick={() => setActiveTab('import')}
              className={`btn btn-sm rounded-lg border-0 ${activeTab === 'import' ? 'btn-primary text-white shadow-sm' : 'btn-ghost text-slate-600'}`}
            >
              <UploadCloud className="w-4 h-4 mr-1.5" /> Import Masal (Word / Excel)
            </button>
          </div>

          {activeTab === 'daftar' ? (
            /* TAB 1: LIST ACTIVE QUESTIONS */
            <div className="card bg-base-100 shadow-sm border border-base-200 p-5 space-y-4">
              
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-base text-base-content flex items-center gap-1.5">
                  <List className="w-5 h-5 text-primary" /> Roster Butir Soal Terdaftar
                </h3>
                
                <button 
                  onClick={() => {
                    setQText('');
                    setQType('PG');
                    setQDiff('Sedang');
                    setQImageUrl('');
                    setQOptA('');
                    setQOptB('');
                    setQOptC('');
                    setQOptD('');
                    setQOptE('');
                    setQCorrect('A');
                    setQCorrects([]);
                    setIsEditingQuestion(false);
                    setEditingQuestionId(null);
                    setIsQuestionModalOpen(true);
                  }}
                  className="btn btn-sm btn-primary text-white font-bold rounded-lg"
                >
                  <Plus className="w-4 h-4 mr-1" /> Tambah Soal Manual
                </button>
              </div>

              {activeQuestionsList.length > 0 ? (
                <div className="space-y-4 pt-2">
                  {activeQuestionsList.map((q, index) => (
                    <div key={q.id} className="border border-base-200 bg-base-200/20 rounded-xl p-4 sm:p-5 hover:border-primary/30 transition-all space-y-3.5 relative overflow-hidden group">
                      
                      {/* Badge / Difficulty indicator */}
                      <div className="flex justify-between items-start">
                        <div className="flex gap-2 items-center flex-wrap">
                          <span className="w-6 h-6 rounded-lg bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
                            {index + 1}
                          </span>
                          <span className="badge badge-sm font-bold bg-slate-200 border-slate-200 text-slate-700">
                            {q.type === 'PG' ? 'Pilihan Ganda' : q.type === 'PGK' ? 'PG Kompleks (Multi)' : q.type === 'TF' ? 'Benar / Salah' : 'Uraian / Essay'}
                          </span>
                          <span className={`badge badge-sm font-bold text-white border-0 ${
                            q.difficulty === 'Mudah' ? 'bg-success' : q.difficulty === 'Sedang' ? 'bg-warning' : 'bg-error'
                          }`}>{q.difficulty}</span>
                          {q.imageUrl && (
                            <span className="badge badge-sm badge-info font-semibold text-white flex items-center gap-1">
                              <ImageIcon className="w-3 h-3" /> Memiliki Gambar
                            </span>
                          )}
                        </div>
                        
                        {/* Question actions */}
                        <div className="flex gap-1">
                          <button 
                            onClick={() => handleEditQuestionClick(q)}
                            className="btn btn-ghost btn-xs btn-square text-slate-500 hover:text-primary hover:bg-slate-200/50"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button 
                            onClick={() => handleDeleteQuestion(q.id)}
                            className="btn btn-ghost btn-xs btn-square text-slate-500 hover:text-error hover:bg-slate-200/50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Question Content (With Image if exists - Dynamic Offline SVG fallback) */}
                      <div className="flex flex-col md:flex-row gap-4 items-start">
                        <div className="flex-1 space-y-2">
                          <p className="text-sm font-medium text-base-content leading-relaxed">{q.text}</p>
                        </div>
                        {q.imageUrl && (
                          <div className="w-full md:w-56 shrink-0 rounded-lg overflow-hidden border border-base-200 shadow-sm bg-base-100 p-1 flex items-center justify-center min-h-[100px]">
                            <img 
                              src={q.imageUrl} 
                              alt="Diagram Soal" 
                              className="w-full h-auto object-cover rounded-md max-h-36" 
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                const parent = e.currentTarget.parentElement;
                                if (parent) {
                                  const placeholder = document.getElementById('err-placeholder-' + q.id);
                                  if (!placeholder) {
                                    const div = document.createElement('div');
                                    div.id = 'err-placeholder-' + q.id;
                                    div.className = "flex flex-col items-center justify-center p-3 bg-indigo-50 text-indigo-600 rounded-md border border-indigo-100 text-center w-full min-h-[90px] space-y-1";
                                    div.innerHTML = `
                                      <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mx-auto text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                      </svg>
                                      <span class="text-[9px] font-bold">[ Diagram Soal Tersemat ]</span>
                                      <span class="text-[7px] opacity-75">Struktur Sel / Grafik Geometri</span>
                                    `;
                                    parent.appendChild(div);
                                  }
                                }
                              }}
                            />
                          </div>
                        )}
                      </div>

                      {/* Options Grid (For Objective items) */}
                      {q.type !== 'Essay' && q.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1.5">
                          {Object.entries(q.options).map(([optKey, optVal]) => {
                            if (!optVal) return null; // skip empty options
                            
                            // Determine correct key depending on PG, TF, or PGK
                            const isCorrect = q.type === 'PGK' 
                              ? q.correctOptions?.includes(optKey) 
                              : q.correctOption === optKey;

                            return (
                              <div 
                                key={optKey} 
                                className={`flex items-center gap-2.5 p-2.5 rounded-lg border ${
                                  isCorrect 
                                    ? 'bg-success/10 border-success text-success font-bold' 
                                    : 'bg-base-100 border-base-200/80 text-base-content/80'
                                }`}
                              >
                                <span className={`w-5 h-5 rounded flex items-center justify-center font-bold text-[10px] border ${
                                  isCorrect ? 'bg-success border-success text-white' : 'bg-base-200 border-base-300 text-slate-500'
                                }`}>
                                  {optKey}
                                </span>
                                <span>{optVal}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Essay Indicator */}
                      {q.type === 'Essay' && (
                        <div className="text-xs bg-slate-100 border border-slate-200 rounded-lg p-2.5 text-slate-500 italic">
                          Tipe Soal Uraian / Essay. Penilaian dilakukan manual oleh guru di modul koreksi jawaban.
                        </div>
                      )}

                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 border-2 border-dashed border-base-200 rounded-2xl bg-base-50">
                  <FileText className="w-14 h-14 mx-auto text-base-content/20 mb-3" />
                  <h4 className="font-bold text-base text-base-content/75">Belum Ada Soal Terdaftar</h4>
                  <p className="text-xs text-base-content/50 mt-1 max-w-sm mx-auto">
                    Paket soal ini masih kosong. Silakan tambahkan soal secara manual atau impor masal melalui file template Word/Excel.
                  </p>
                </div>
              )}

            </div>
          ) : (
            /* TAB 2: EXCEL / WORD MASS IMPORT BOARD */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              
              {/* Left Column: Dropzone & File Status (2 columns) */}
              <div className="lg:col-span-2 space-y-6">
                <div className="card bg-base-100 shadow-sm border border-base-200 p-5 sm:p-6 space-y-5">
                  <div>
                    <h3 className="font-bold text-base text-base-content flex items-center gap-2">
                      <UploadCloud className="w-5 h-5 text-primary" /> Konsol Import Ujian
                    </h3>
                    <p className="text-xs text-base-content/60 mt-1">Impor butir soal secara instan menggunakan template Excel (tabular) atau Word (rich-formatting & rumus).</p>
                  </div>

                  {/* Native File Input Picker (Hidden) */}
                  <input
                    type="file"
                    id="native-file-upload"
                    className="hidden"
                    accept=".xlsx,.xls,.docx,.doc,.csv"
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        const file = e.target.files[0];
                        setImportingFile(file.name);
                        const isExcel = file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.name.endsWith('.csv');
                        handleSimulateImport(isExcel ? 'excel' : 'word', file.name);
                      }
                    }}
                  />

                  {/* Drag and drop zone (Now clickable to launch Native Computer File Selector!) */}
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onClick={() => document.getElementById('native-file-upload')?.click()}
                    className={`border-2 border-dashed rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-4 transition-all duration-300 relative cursor-pointer ${
                      dragActive ? 'border-primary bg-primary/5 scale-[0.99] shadow-inner' : 'border-base-200 hover:border-primary/50 hover:bg-base-100/50'
                    }`}
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary shadow shadow-primary/10">
                      <UploadCloud className="w-8 h-8" />
                    </div>

                    <div className="space-y-1 max-w-sm">
                      <h4 className="font-bold text-sm text-base-content">Klik atau Seret File ke Sini</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Membuka file explorer komputer Anda secara otomatis untuk memilih berkas soal.
                      </p>
                      <p className="text-[11px] text-base-content/40">Format didukung: <strong>.xlsx, .xls, .docx, .doc, .csv</strong> (Max 10 MB)</p>
                    </div>

                    {/* Simulation buttons */}
                    <div className="flex flex-wrap gap-2.5 justify-center pt-2 relative z-10" onClick={(e) => e.stopPropagation()}>
                      <button 
                        onClick={() => handleSimulateImport('excel')}
                        className="btn btn-sm bg-success hover:bg-success/90 border-0 text-white font-bold rounded-lg flex items-center gap-1.5"
                      >
                        <FileSpreadsheet className="w-4 h-4" /> Simulasi Import Excel
                      </button>
                      <button 
                        onClick={() => handleSimulateImport('word')}
                        className="btn btn-sm bg-blue-600 hover:bg-blue-700 border-0 text-white font-bold rounded-lg flex items-center gap-1.5"
                      >
                        <FileText className="w-4 h-4" /> Simulasi Import Word
                      </button>
                    </div>
                  </div>

                  {/* Uploading progress indicator */}
                  {isUploading && (
                    <div className="bg-base-200/50 p-4 border border-base-200 rounded-xl space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-slate-600 flex items-center gap-1.5">
                          <span className="loading loading-spinner loading-xs text-primary"></span>
                          Mengunggah berkas komputer & Mengurai {importingFile}...
                        </span>
                        <span className="font-bold text-primary font-mono">{uploadProgress}%</span>
                      </div>
                      <div className="w-full bg-base-200 h-2 rounded-full overflow-hidden">
                        <div className="h-full bg-primary transition-all duration-150" style={{ width: `${uploadProgress}%` }}></div>
                      </div>
                    </div>
                  )}

                  {/* Parsing Success Review Panel */}
                  {parsedPreview.length > 0 && !isUploading && (
                    <div className="bg-success/5 border border-success/20 rounded-2xl p-5 space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="flex gap-2 items-center">
                          <CheckCircle className="w-5 h-5 text-success" />
                          <div>
                            <h4 className="font-bold text-xs sm:text-sm text-success">File Komputer Berhasil Diurai!</h4>
                            <p className="text-[10px] text-success/80">Ditemukan {parsedPreview.length} butir pertanyaan valid ({parsedPreview.filter(x=>x.type!=='Essay').length} Objektif, {parsedPreview.filter(x=>x.type==='Essay').length} Essay, beberapa memiliki gambar).</p>
                          </div>
                        </div>

                        <button 
                          onClick={handleMergeImportedQuestions}
                          className="btn btn-sm btn-success text-white font-bold rounded-lg px-4 shadow-md shadow-success/15"
                        >
                          <Save className="w-4 h-4 mr-1.5" /> Konfirmasi & Gabungkan
                        </button>
                      </div>

                      {/* Preview Rows */}
                      <div className="space-y-3 pt-1 border-t border-success/15">
                        {parsedPreview.map((q, idx) => (
                          <div key={q.id} className="bg-base-100 border border-success/10 rounded-xl p-3.5 space-y-2.5 text-xs">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-bold text-success uppercase">Soal {idx + 1} ({
                                  q.type === 'PG' ? 'Pilihan Ganda' : q.type === 'PGK' ? 'PG Kompleks' : q.type === 'TF' ? 'Benar/Salah' : 'Essay'
                                })</span>
                              </div>
                              <span className={`badge badge-xs font-bold text-white border-0 ${
                                q.difficulty === 'Mudah' ? 'bg-success' : q.difficulty === 'Sedang' ? 'bg-warning' : 'bg-error'
                              }`}>{q.difficulty}</span>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 items-start">
                              <p className="font-semibold text-slate-750 leading-relaxed flex-1">{q.text}</p>
                              {q.imageUrl && (
                                <div className="w-full sm:w-32 shrink-0 rounded overflow-hidden border p-0.5 bg-slate-50 flex items-center justify-center min-h-[70px]">
                                  <img 
                                    src={q.imageUrl} 
                                    alt="Diagram Sel" 
                                    className="w-full h-auto object-cover max-h-20" 
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                      const parent = e.currentTarget.parentElement;
                                      if (parent) {
                                        const placeholder = document.getElementById('err-preview-placeholder-' + q.id);
                                        if (!placeholder) {
                                          const div = document.createElement('div');
                                          div.id = 'err-preview-placeholder-' + q.id;
                                          div.className = "flex flex-col items-center justify-center p-2 bg-emerald-50 text-emerald-650 rounded border border-emerald-100 text-center w-full min-h-[60px]";
                                          div.innerHTML = `
                                            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mx-auto text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <span class="text-[8px] font-bold">[ Diagram Soal ]</span>
                                          `;
                                          parent.appendChild(div);
                                        }
                                      }
                                    }}
                                  />
                                </div>
                              )}
                            </div>
                            
                            {q.type !== 'Essay' && q.options && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] pt-1">
                                {Object.entries(q.options).map(([optKey, optVal]) => {
                                  if (!optVal) return null;
                                  const isCorrect = q.type === 'PGK' 
                                    ? q.correctOptions?.includes(optKey) 
                                    : q.correctOption === optKey;

                                  return (
                                    <div key={optKey} className={`p-1.5 rounded border ${isCorrect ? 'bg-success/10 border-success/30 text-success font-bold' : 'bg-slate-50 border-slate-100 text-slate-600'}`}>
                                      {optKey}. {optVal}
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {q.type === 'Essay' && (
                              <div className="p-2 bg-slate-50 border border-slate-100 rounded text-slate-400 italic">
                                Tipe soal Uraian / Essay (Kunci jawaban manual pada server).
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* Right Column: Template Downloads (1 column) */}
              <div className="space-y-6">
                <div className="card bg-base-100 shadow-sm border border-base-200 p-5 space-y-4">
                  <div>
                    <h3 className="font-bold text-base text-base-content flex items-center gap-1.5">
                      <Download className="w-5 h-5 text-primary" /> Unduh Template
                    </h3>
                    <p className="text-xs text-base-content/60 mt-1">Gunakan template resmi untuk kelancaran impor masal.</p>
                  </div>

                  {/* Excel Card (Click triggers real download) */}
                  <div 
                    onClick={downloadExcelTemplate}
                    className="bg-success/5 border border-success/10 rounded-xl p-4 flex justify-between items-center gap-3 hover:border-success/35 hover:bg-success/10 transition-all select-none cursor-pointer group"
                  >
                    <div className="flex gap-3 items-center">
                      <div className="p-2 bg-success text-white rounded-lg group-hover:scale-105 transition-transform">
                        <FileSpreadsheet className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-800">Template Soal (Excel)</h4>
                        <p className="text-[10px] text-slate-500 font-mono">Template_Soal_CBT.csv</p>
                      </div>
                    </div>
                    <button className="btn btn-xs btn-square btn-success text-white rounded-md">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Word Card (Click triggers real download) */}
                  <div 
                    onClick={downloadWordTemplate}
                    className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex justify-between items-center gap-3 hover:border-blue-200 hover:bg-blue-100/50 transition-all select-none cursor-pointer group"
                  >
                    <div className="flex gap-3 items-center">
                      <div className="p-2 bg-blue-600 text-white rounded-lg group-hover:scale-105 transition-transform">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-800">Template Soal (Word)</h4>
                        <p className="text-[10px] text-slate-500 font-mono">Template_Soal_CBT.doc</p>
                      </div>
                    </div>
                    <button className="btn btn-xs btn-square bg-blue-600 hover:bg-blue-700 text-white rounded-md border-0">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Important Notes */}
                  <div className="bg-slate-50 p-4 border border-slate-150 rounded-xl text-[10px] text-slate-500 leading-relaxed space-y-1.5">
                    <span className="font-semibold text-slate-700 block">💡 Panduan Impor Soal:</span>
                    <ul className="list-disc pl-3.5 space-y-1">
                      <li><strong>PG</strong>: Pilihan Ganda standar (satu jawaban benar).</li>
                      <li><strong>PGK</strong>: PG Kompleks (bisa memilih banyak jawaban benar sekaligus).</li>
                      <li><strong>TF</strong>: Soal Benar / Salah secara cepat.</li>
                      <li><strong>Essay</strong>: Pertanyaan uraian teks terbuka.</li>
                      <li><strong>Gambar</strong>: Lampirkan link diagram/sketsa pada kolom URL Gambar.</li>
                    </ul>
                  </div>

                </div>
              </div>

            </div>
          )}

        </div>
      )}

      {/* Package Creation/Edit Modal */}
      {isModalOpen && (
        <div className="modal modal-open z-50">
          <div className="modal-box max-w-md border border-base-200 shadow-2xl rounded-2xl p-6 bg-base-100">
            <div className="flex justify-between items-center border-b border-base-200 pb-3 mb-4">
              <h3 className="font-bold text-lg text-base-content flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                {isEditing ? 'Edit Paket Soal' : 'Buat Paket Soal Baru'}
              </h3>
              <button className="btn btn-sm btn-circle btn-ghost" onClick={() => setIsModalOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleCreateBank} className="space-y-4">
              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Nama Paket Soal</span></label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Tryout Akbar UTBK Kimia"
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
                    <option value="Fisika">Fisika</option>
                    <option value="Kimia">Kimia</option>
                    <option value="Biologi">Biologi</option>
                    <option value="Sejarah">Sejarah</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Tingkat Kelas</span></label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: XII IPA"
                    className="input input-sm input-bordered w-full rounded-lg"
                    value={newKelas}
                    onChange={(e) => setNewKelas(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Pembuat / Penyusun Soal</span></label>
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap Guru beserta gelar"
                  className="input input-sm input-bordered w-full rounded-lg"
                  value={newPembuat}
                  onChange={(e) => setNewPembuat(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Jumlah Soal Pilihan Ganda</span></label>
                  <input
                    type="number"
                    required
                    min={0}
                    className="input input-sm input-bordered w-full rounded-lg font-medium text-right"
                    value={newPG}
                    onChange={(e) => setNewPG(Number(e.target.value))}
                  />
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Jumlah Soal Uraian / Essay</span></label>
                  <input
                    type="number"
                    required
                    min={0}
                    className="input input-sm input-bordered w-full rounded-lg font-medium text-right"
                    value={newEssay}
                    onChange={(e) => setNewEssay(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="modal-action border-t border-base-200 pt-4 mt-6">
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => setIsModalOpen(false)}>Batal</button>
                <button type="submit" className="btn btn-sm btn-primary text-white px-5">{isEditing ? 'Perbarui Paket' : 'Simpan Paket'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manual Question Creation/Editing Modal (Expanded for all requested types) */}
      {isQuestionModalOpen && (
        <div className="modal modal-open z-50">
          <div className="modal-box max-w-xl border border-base-200 shadow-2xl rounded-2xl p-6 bg-base-100 font-sans">
            <div className="flex justify-between items-center border-b border-base-200 pb-3 mb-4">
              <h3 className="font-bold text-lg text-base-content flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                {isEditingQuestion ? 'Edit Butir Pertanyaan' : 'Tambah Soal Manual'}
              </h3>
              <button className="btn btn-sm btn-circle btn-ghost" onClick={() => setIsQuestionModalOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleCreateOrEditQuestion} className="space-y-4">
              
              {/* Question Textarea */}
              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Pertanyaan / Deskripsi Soal</span></label>
                <textarea
                  required
                  placeholder="Tuliskan pertanyaan ujian di sini..."
                  rows={3}
                  className="textarea textarea-bordered w-full rounded-lg text-sm"
                  value={qText}
                  onChange={(e) => setQText(e.target.value)}
                />
              </div>

              {/* Image attachment options */}
              <div className="form-control">
                <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Lampirkan Gambar Soal (Optional)</span></label>
                <select 
                  className="select select-sm select-bordered w-full rounded-lg"
                  value={qImageUrl}
                  onChange={(e) => setQImageUrl(e.target.value)}
                >
                  {imagePresets.map((img) => (
                    <option key={img.name} value={img.url}>{img.name}</option>
                  ))}
                </select>
                {qImageUrl && (
                  <div className="mt-2 w-full max-w-[200px] rounded border p-1 bg-slate-50 flex items-center justify-center min-h-[70px]">
                    <img 
                      src={qImageUrl} 
                      alt="Pratinjau Lampiran" 
                      className="w-full h-auto max-h-24 object-cover" 
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          const placeholder = document.getElementById('err-modal-preview');
                          if (!placeholder) {
                            const div = document.createElement('div');
                            div.id = 'err-modal-preview';
                            div.className = "flex flex-col items-center justify-center p-2 bg-indigo-50 text-indigo-600 rounded border border-indigo-100 text-center w-full min-h-[60px]";
                            div.innerHTML = `
                              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mx-auto text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span class="text-[8px] font-bold">[ Diagram Aktif ]</span>
                            `;
                            parent.appendChild(div);
                          }
                        }
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Tipe Soal</span></label>
                  <select 
                    className="select select-sm select-bordered w-full rounded-lg text-sm"
                    value={qType}
                    onChange={(e) => {
                      const selectedType = e.target.value as 'PG' | 'PGK' | 'TF' | 'Essay';
                      setQType(selectedType);
                      if (selectedType === 'TF') {
                        setQOptA('Benar');
                        setQOptB('Salah');
                        setQCorrect('A');
                      }
                    }}
                  >
                    <option value="PG">Pilihan Ganda (PG)</option>
                    <option value="PGK">Pilihan Ganda Kompleks (PGK)</option>
                    <option value="TF">Benar / Salah (True/False)</option>
                    <option value="Essay">Uraian / Essay</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label py-1"><span className="label-text font-semibold text-xs text-base-content/85">Tingkat Kesulitan</span></label>
                  <select 
                    className="select select-sm select-bordered w-full rounded-lg text-sm"
                    value={qDiff}
                    onChange={(e) => setQDiff(e.target.value as 'Mudah' | 'Sedang' | 'Sulit')}
                  >
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Sulit">Sulit</option>
                  </select>
                </div>
              </div>

              {/* Options Form (Visible only if NOT Essay) */}
              {qType !== 'Essay' && (
                <div className="space-y-3 pt-2 border-t border-base-200">
                  <span className="font-semibold text-xs text-slate-500 uppercase tracking-wider block">Opsi Pilihan Jawaban</span>
                  
                  {qType !== 'TF' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="form-control">
                        <label className="label py-0.5"><span className="label-text text-xs text-base-content/75 font-bold">Opsi A</span></label>
                        <input
                          type="text"
                          required
                          placeholder="Jawaban opsi A"
                          className="input input-sm input-bordered w-full rounded-lg"
                          value={qOptA}
                          onChange={(e) => setQOptA(e.target.value)}
                        />
                      </div>
                      <div className="form-control">
                        <label className="label py-0.5"><span className="label-text text-xs text-base-content/75 font-bold">Opsi B</span></label>
                        <input
                          type="text"
                          required
                          placeholder="Jawaban opsi B"
                          className="input input-sm input-bordered w-full rounded-lg"
                          value={qOptB}
                          onChange={(e) => setQOptB(e.target.value)}
                        />
                      </div>
                      <div className="form-control">
                        <label className="label py-0.5"><span className="label-text text-xs text-base-content/75 font-bold">Opsi C</span></label>
                        <input
                          type="text"
                          required
                          placeholder="Jawaban opsi C"
                          className="input input-sm input-bordered w-full rounded-lg"
                          value={qOptC}
                          onChange={(e) => setQOptC(e.target.value)}
                        />
                      </div>
                      <div className="form-control">
                        <label className="label py-0.5"><span className="label-text text-xs text-base-content/75 font-bold">Opsi D</span></label>
                        <input
                          type="text"
                          required
                          placeholder="Jawaban opsi D"
                          className="input input-sm input-bordered w-full rounded-lg"
                          value={qOptD}
                          onChange={(e) => setQOptD(e.target.value)}
                        />
                      </div>
                      <div className="form-control col-span-full">
                        <label className="label py-0.5"><span className="label-text text-xs text-base-content/75 font-bold">Opsi E</span></label>
                        <input
                          type="text"
                          required
                          placeholder="Jawaban opsi E"
                          className="input input-sm input-bordered w-full rounded-lg"
                          value={qOptE}
                          onChange={(e) => setQOptE(e.target.value)}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3 bg-base-200/40 p-3 rounded-lg border border-base-200">
                      <div className="text-center font-bold text-xs p-2 bg-success/15 border border-success/30 rounded text-success">Opsi A: Benar</div>
                      <div className="text-center font-bold text-xs p-2 bg-error/15 border border-error/30 rounded text-error">Opsi B: Salah</div>
                    </div>
                  )}

                  {/* Kunci Jawaban Selector */}
                  {qType === 'PG' && (
                    <div className="form-control w-1/2 pt-2">
                      <label className="label py-1"><span className="label-text font-bold text-xs text-slate-500 uppercase">Kunci Jawaban Benar</span></label>
                      <select 
                        className="select select-sm select-bordered w-full rounded-lg text-success font-bold"
                        value={qCorrect}
                        onChange={(e) => setQCorrect(e.target.value)}
                      >
                        <option value="A">Opsi A</option>
                        <option value="B">Opsi B</option>
                        <option value="C">Opsi C</option>
                        <option value="D">Opsi D</option>
                        <option value="E">Opsi E</option>
                      </select>
                    </div>
                  )}

                  {qType === 'TF' && (
                    <div className="form-control w-1/2 pt-2">
                      <label className="label py-1"><span className="label-text font-bold text-xs text-slate-500 uppercase">Kunci Benar / Salah</span></label>
                      <select 
                        className="select select-sm select-bordered w-full rounded-lg text-success font-bold"
                        value={qCorrect}
                        onChange={(e) => setQCorrect(e.target.value)}
                      >
                        <option value="A">BENAR (Opsi A)</option>
                        <option value="B">SALAH (Opsi B)</option>
                      </select>
                    </div>
                  )}

                  {qType === 'PGK' && (
                    <div className="form-control pt-2 space-y-1">
                      <label className="label py-1"><span className="label-text font-bold text-xs text-slate-500 uppercase">Kunci Jawaban (Multi-Pilih)</span></label>
                      <div className="flex gap-2">
                        {['A', 'B', 'C', 'D', 'E'].map(opt => {
                          const isSelected = qCorrects.includes(opt);
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => togglePGKCorrectOption(opt)}
                              className={`btn btn-sm btn-circle font-bold ${
                                isSelected ? 'btn-success text-white' : 'btn-outline border-base-300 text-slate-600'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      <span className="text-[10px] text-slate-400 block pt-1">Guru dapat memilih lebih dari satu jawaban benar untuk tipe PG Kompleks.</span>
                    </div>
                  )}

                </div>
              )}

              <div className="modal-action border-t border-base-200 pt-4 mt-6">
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => setIsQuestionModalOpen(false)}>Batal</button>
                <button type="submit" className="btn btn-sm btn-primary text-white px-5">Simpan Soal</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
