import React from 'react';

const ReportForm = ({ formData, setFormData, setFile, onSubmit, onCancel, editMode }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-gray-800 mb-6">
        {editMode ? 'Edit Laporan' : 'Tambah Laporan Baru'}
      </h3>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi Tempat Sampah</label>
          <input
            type="text"
            value={formData.lokasi_tempat_sampah}
            onChange={(e) => setFormData({ ...formData, lokasi_tempat_sampah: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Waktu Monitoring</label>
          <input
            type="datetime-local"
            value={formData.waktu_laporan}
            onChange={(e) => setFormData({ ...formData, waktu_laporan: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Volume Sampah</label>
          <input
            type="number"
            min="0"
            value={formData.volume_sampah}
            onChange={(e) => {
              const val = e.target.value;
              let status = '';
              const num = parseInt(val);
              if (!isNaN(num)) {
                if (num <= 40) status = 'Kosong';
                else if (num <= 80) status = 'Penuh';
                else if (num > 80) status = 'Overflow';
              }
              setFormData({ ...formData, volume_sampah: val, status_kondisi: status });
            }}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status Kondisi (Otomatis)</label>
          <select
            value={formData.status_kondisi}
            disabled
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed outline-none transition duration-200"
          >
            <option value="">Status akan terisi otomatis</option>
            <option value="Kosong">Kosong ( 0 - 40% )</option>
            <option value="Penuh">Penuh ( 41 - 80% )</option>
            <option value="Overflow">Overflow (&gt;80%)</option>
          </select>
          <input type="hidden" name="status_kondisi" value={formData.status_kondisi} />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
          <textarea
            rows="4"
            value={formData.deskripsi}
            onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Upload Foto Bukti
            <span className="text-xs text-gray-400 font-normal ml-1">(JPG, PNG, GIF, WEBP)</span>
          </label>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.gif,.webp"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>

        {formData.existing_file && (
          <div className="mt-2">
            <p className="text-xs text-gray-500 mb-1">Gambar saat ini:</p>
            <img
              src={`http://localhost:5000/uploads/${formData.existing_file}`}
              className="w-32 h-20 object-cover rounded-lg border border-gray-200"
              alt="Foto bukti"
            />
            <p className="text-xs text-amber-600 mt-1">* Upload gambar baru untuk mengganti gambar ini</p>
          </div>
        )}

        <div className="pt-4 flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200"
          >
            {editMode ? 'Perbarui' : 'Simpan'}
          </button>
          {editMode && (
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition duration-200"
            >
              Batal
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ReportForm;
