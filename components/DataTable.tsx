
import React from 'react';
import type { Registration } from '../types';

interface DataTableProps {
  registrations: Registration[];
}

const DataTable: React.FC<DataTableProps> = ({ registrations }) => {

  const convertToCSV = (data: Registration[]): string => {
    if (data.length === 0) return '';
    const headers = [
      'ID Registro', 'Fecha Registro', 'No. Documento', 'No. Licencia',
      'Fecha Nacimiento', 'Nombres y Apellidos', 'Categoría', 'Club',
      'Patrocinador', 'Género', 'Correo', 'Celular'
    ];
    const rows = data.map(reg => [
      reg.id,
      new Date(reg.registrationDate).toLocaleString(),
      reg.documentNumber,
      reg.licenseNumber || '',
      reg.birthDate,
      `"${reg.fullName.replace(/"/g, '""')}"`,
      reg.category,
      `"${(reg.club || '').replace(/"/g, '""')}"`,
      `"${(reg.sponsor || '').replace(/"/g, '""')}"`,
      reg.gender,
      reg.email,
      reg.mobileNumber || ''
    ].join(','));
    return [headers.join(','), ...rows].join('\n');
  };

  const handleExport = () => {
    const csvData = convertToCSV(registrations);
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `registros_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-brand-primary">Participantes Registrados</h2>
        <button
          onClick={handleExport}
          disabled={registrations.length === 0}
          className="px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-sm hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
          Exportar a Excel (CSV)
        </button>
      </div>

      {registrations.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-brand-subtext">No hay registros para mostrar.</p>
          <p className="text-sm text-gray-400 mt-2">Complete el formulario para agregar un nuevo participante.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-subtext uppercase tracking-wider">Nombre Completo</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-subtext uppercase tracking-wider">Documento</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-subtext uppercase tracking-wider">Categoría</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-subtext uppercase tracking-wider">Club</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-subtext uppercase tracking-wider">Correo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {registrations.map((reg) => (
                <tr key={reg.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-text">{reg.fullName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-subtext">{reg.documentNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-subtext">{reg.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-subtext">{reg.club || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-subtext">{reg.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DataTable;
