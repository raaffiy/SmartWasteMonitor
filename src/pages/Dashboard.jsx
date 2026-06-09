import React, { useState } from 'react';
import { useAuthContext } from '../hooks/AuthContext';
import { useReports } from '../hooks/useReports';
import Navbar from '../components/Navbar';
import ReportForm from '../components/ReportForm';
import ReportTable from '../components/ReportTable';

const Dashboard = () => {
  const { user, logout } = useAuthContext();
  const { reports, saveReport, deleteReport } = useReports();
  const [editData, setEditData] = useState(null);
  const [formData, setFormData] = useState({
    lokasi_tempat_sampah: '',
    waktu_laporan: '',
    volume_sampah: '',
    status_kondisi: '',
    deskripsi: '',
    existing_file: ''
  });
  const [file, setFile] = useState(null);

  const handleEdit = (report) => {
    setEditData(report);
    setFormData({
      id: report.id,
      lokasi_tempat_sampah: report.lokasi_tempat_sampah,
      waktu_laporan: report.waktu_laporan,
      volume_sampah: report.volume_sampah,
      status_kondisi: report.status_kondisi,
      deskripsi: report.deskripsi,
      existing_file: report.file
    });
  };

  const handleCancel = () => {
    setEditData(null);
    setFormData({
      lokasi_tempat_sampah: '',
      waktu_laporan: '',
      volume_sampah: '',
      status_kondisi: '',
      deskripsi: '',
      existing_file: ''
    });
    setFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveReport(formData, file);
    handleCancel();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={logout} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ReportForm
              formData={formData}
              setFormData={setFormData}
              setFile={setFile}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              editMode={!!editData}
            />
          </div>

          <div className="lg:col-span-2">
            <ReportTable
              reports={reports}
              onEdit={handleEdit}
              onDelete={deleteReport}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
