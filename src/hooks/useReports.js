import { useState, useEffect, useCallback } from 'react';
import reportService from '../services/reportService';

export const useReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = useCallback(async () => {
    setLoading(true);
    const data = await reportService.getAll();
    setReports(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const saveReport = async (reportData, file) => {
    const result = await reportService.save(reportData, file);
    if (result.success) {
      await fetchReports();
    }
    return result;
  };

  const deleteReport = async (id) => {
    const result = await reportService.delete(id);
    if (result.success) {
      await fetchReports();
    }
    return result;
  };

  return {
    reports,
    loading,
    fetchReports,
    saveReport,
    deleteReport
  };
};
