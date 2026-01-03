import { GoogleGenAI } from "@google/genai";
import { RPKFormData } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateRPK = async (data: RPKFormData): Promise<string> => {
  const ai = getClient();
  
  const prompt = `
    Bertindaklah sebagai ahli kurikulum pendidikan Indonesia (Kurikulum Merdeka). 
    Buatkan dokumen "Rencana Pembelajaran Kokurikuler" (RPK) yang lengkap dan profesional berdasarkan data berikut:
    
    DATA INPUT:
    - Satuan Pendidikan: ${data.schoolName}
    - Guru: ${data.teacherName} (NIP: ${data.teacherNip})
    - Kepala Sekolah: ${data.principalName} (NIP: ${data.principalNip})
    - Jenjang: ${data.educationLevel}
    - Kelas: ${data.className}
    - Tema Kokurikuler: ${data.theme}
    - Tujuan Pembelajaran Utama: ${data.learningObjective}
    - Jumlah Pertemuan: ${data.meetingCount}
    - Durasi per Pertemuan: ${data.durationPerMeeting}
    - Praktik Pedagogis: ${data.pedagogicalPractice}
    - Dimensi Lulusan: ${data.dimensions.join(', ')}

    INSTRUKSI FORMAT OUTPUT:
    Hasilkan output dalam format HTML (HyperText Markup Language) murni tanpa tag \`\`\`html\`\`\` atau markdown. Gunakan inline style untuk tabel agar border terlihat saat disalin (contoh: style="border: 1px solid black; border-collapse: collapse;").
    
    Struktur Dokumen (Wajib):
    
    1. JUDUL: "RENCANA PEMBELAJARAN KOKURIKULER (RPK)" (Tengah/Center)
    
    2. BAGIAN I: IDENTITAS (Gunakan Tabel)
       Kolom: Nama Satuan Pendidikan, Tema Kokurikuler, Kelas, Semester (Asumsikan saat ini), Durasi Pertemuan.
    
    3. BAGIAN II: IDENTIFIKASI
       - Karakteristik Siswa (Generate narasi singkat karakteristik umum siswa jenjang ${data.educationLevel} yang relevan dengan tema).
       - Tema Kokurikuler (Ambil dari input).
       - Tujuan Pembelajaran Kokurikuler (Ambil dari input).

    4. BAGIAN III: DESAIN PEMBELAJARAN
       - Lintas Disiplin Ilmu: (Sebutkan mata pelajaran yang relevan berkolaborasi).
       - Topik Pembelajaran: (Kembangkan topik spesifik dari tujuan).
       - Praktik Pedagogis: ${data.pedagogicalPractice}
       - Kemitraan Pembelajaran: (Saran mitra yang relevan, misal: UKM, Dinas terkait, Orang Tua).
       - Lingkungan Pembelajaran: (Setting lokasi, misal: Kelas, Taman, Lab).
       - Pemanfaatan Digital: (Sebutkan tools spesifik, misal: Canva, Quizizz, Google Form, YouTube).

    5. BAGIAN IV: PENGALAMAN BELAJAR (Gunakan Tabel untuk rincian langkah)
       Buat tabel dengan kolom: Tahap, Kegiatan (Guru & Siswa), Alokasi Waktu (Estimasi).
       Bagian ini harus mencakup ${data.meetingCount} pertemuan.
       Setiap pertemuan harus memuat sintaks ${data.pedagogicalPractice}.
       
       Kelompokkan alur besar menjadi:
       - MEMAHAMI (Berkesadaran/Bermakna/Menggembirakan): Kegiatan awal/pendahuluan.
       - MENGAPLIKASI (Berkesadaran/Bermakna/Menggembirakan): Kegiatan inti/aksi nyata.
       - REFLEKSI (Berkesadaran/Bermakna/Menggembirakan): Kegiatan penutup/evaluasi.

    6. BAGIAN V: ASESMEN PEMBELAJARAN
       - Asesmen Awal (Diagnostik): Deskripsi singkat dan Tabel Rubrik sederhana.
       - Asesmen Proses (Formatif): Deskripsi (Observasi/Diskusi) dan Tabel Rubrik.
       - Asesmen Akhir (Sumatif): Deskripsi (Produk/Presentasi) dan Kisi-kisi/Soal sederhana.

    7. BAGIAN VI: LAMPIRAN
       - Ringkasan Materi: (Buatkan ringkasan materi relevan sekitar 2-3 paragraf).
       - Lembar Kerja Murid (LKM): (Buatkan outline/contoh LKM sederhana).

    PENTING:
    - Gunakan Bahasa Indonesia yang baku dan formal (EYD).
    - Pastikan tabel memiliki border yang jelas (border="1" style="border-collapse: collapse; width: 100%;").
    - Sel tabel harus memiliki padding (style="padding: 8px;").
    - Jangan menyertakan tanda tangan di output HTML ini (akan ditambahkan manual oleh sistem aplikasi di bagian bawah).
  `;

  // Using gemini-3-pro-preview for better reasoning on complex educational structures
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      temperature: 0.7, 
      thinkingConfig: { thinkingBudget: 1024 } // Allow some thinking for structuring the lesson plan
    }
  });

  return response.text || "<p>Gagal menghasilkan konten. Silakan coba lagi.</p>";
};