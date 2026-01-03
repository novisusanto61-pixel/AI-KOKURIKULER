import React, { useState } from 'react';
import { RPKFormData, EducationLevel, PedagogicalPractice, GraduateDimension } from '../types';

interface RPKFormProps {
  onSubmit: (data: RPKFormData) => void;
  isLoading: boolean;
}

const RPKForm: React.FC<RPKFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<RPKFormData>({
    schoolName: '',
    teacherName: '',
    teacherNip: '',
    principalName: '',
    principalNip: '',
    educationLevel: EducationLevel.SD,
    className: '',
    theme: '',
    learningObjective: '',
    meetingCount: 2,
    durationPerMeeting: '2 x 35 Menit',
    pedagogicalPractice: PedagogicalPractice.PjBL,
    dimensions: [],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDimensionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value as GraduateDimension;
    setFormData(prev => {
      if (e.target.checked) {
        return { ...prev, dimensions: [...prev.dimensions, value] };
      } else {
        return { ...prev, dimensions: prev.dimensions.filter(d => d !== value) };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.dimensions.length === 0) {
      alert("Pilih minimal satu dari Dimensi Lulusan");
      return;
    }
    onSubmit(formData);
  };

  const getClassOptions = (level: EducationLevel) => {
    switch (level) {
      case EducationLevel.SD: return ['1', '2', '3', '4', '5', '6'];
      case EducationLevel.SMP: return ['7', '8', '9'];
      case EducationLevel.SMA: return ['10', '11', '12'];
      default: return [];
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 space-y-6">
      <div className="border-b pb-4 mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Identitas Sekolah & Pendidik</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nama Satuan Pendidikan</label>
          <input required type="text" name="schoolName" value={formData.schoolName} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Jenjang Pendidikan</label>
          <select name="educationLevel" value={formData.educationLevel} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500">
            {Object.values(EducationLevel).map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Kelas</label>
          <select required name="className" value={formData.className} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500">
            <option value="">Pilih Kelas</option>
            {getClassOptions(formData.educationLevel).map(cls => (
              <option key={cls} value={cls}>Kelas {cls}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nama Guru</label>
          <input required type="text" name="teacherName" value={formData.teacherName} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">NIP Guru</label>
          <input required type="text" name="teacherNip" value={formData.teacherNip} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Nama Kepala Sekolah</label>
          <input required type="text" name="principalName" value={formData.principalName} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">NIP Kepala Sekolah</label>
          <input required type="text" name="principalNip" value={formData.principalNip} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" />
        </div>
      </div>

      <div className="border-b pb-4 mb-4 mt-8">
        <h2 className="text-xl font-semibold text-gray-800">Detail Perencanaan</h2>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Tema Kokurikuler</label>
        <input required type="text" name="theme" value={formData.theme} onChange={handleChange} placeholder="Contoh: Gaya Hidup Berkelanjutan" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Tujuan Pembelajaran</label>
        <textarea required name="learningObjective" value={formData.learningObjective} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Deskripsikan tujuan pembelajaran spesifik..." />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Jumlah Pertemuan</label>
          <input required type="number" min="1" name="meetingCount" value={formData.meetingCount} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Durasi per Pertemuan</label>
          <input required type="text" name="durationPerMeeting" value={formData.durationPerMeeting} onChange={handleChange} placeholder="Contoh: 3 x 40 Menit" className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Praktik Pedagogis</label>
          <select name="pedagogicalPractice" value={formData.pedagogicalPractice} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:ring-blue-500 focus:border-blue-500">
             {Object.values(PedagogicalPractice).map(prac => (
              <option key={prac} value={prac}>{prac}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Dimensi Lulusan</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {Object.values(GraduateDimension).map((dim) => (
            <div key={dim} className="flex items-start">
              <input
                id={`dim-${dim}`}
                type="checkbox"
                value={dim}
                checked={formData.dimensions.includes(dim)}
                onChange={handleDimensionChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
              />
              <label htmlFor={`dim-${dim}`} className="ml-2 block text-sm text-gray-900">
                {dim}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'}`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sedang Membuat RPK... (Mohon tunggu)
            </>
          ) : (
            'Buat RPK Sekarang'
          )}
        </button>
      </div>
    </form>
  );
};

export default RPKForm;