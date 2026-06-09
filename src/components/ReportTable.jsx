import React from 'react';
import { Trash2, Edit3, Image as ImageIcon } from 'lucide-react';

const ReportTable = ({ reports, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-800">Daftar Laporan</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <th className="px-6 py-3 font-semibold">Foto & Info</th>
              <th className="px-6 py-3 font-semibold">Status</th>
              <th className="px-6 py-3 font-semibold">Waktu</th>
              <th className="px-6 py-3 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {reports.length > 0 ? (
              reports.map((p) => {
                const badgeColor =
                  p.status_kondisi === 'Kosong'
                    ? 'bg-green-100 text-green-700'
                    : p.status_kondisi === 'Penuh'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-red-100 text-red-700';
                return (
                  <tr key={p.id} className="hover:bg-gray-50 transition duration-150">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-4">
                        {p.file ? (
                          <img
                            src={`http://localhost:5000/uploads/${p.file}`}
                            className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                            alt="Foto bukti"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://via.placeholder.com/48?text=No+Image';
                            }}
                          />
                        ) : (
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <ImageIcon className="w-6 h-6 text-gray-300" />
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{p.lokasi_tempat_sampah}</p>
                          <p className="text-xs text-gray-500">Volume: {p.volume_sampah}%</p>
                          <p className="text-xs text-gray-400 line-clamp-1">
                            {p.deskripsi.substring(0, 60)}...
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${badgeColor}`}>
                        {p.status_kondisi}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-500 whitespace-nowrap">
                      {new Date(p.waktu_laporan).toLocaleString('id-ID', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => onEdit(p)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition duration-200"
                          title="Edit"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm('Yakin ingin menghapus laporan ini?')) {
                              onDelete(p.id);
                            }
                          }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition duration-200"
                          title="Hapus"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-10 text-center text-gray-400">
                  Belum ada data laporan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportTable;
