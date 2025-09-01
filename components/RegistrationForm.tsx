
import React, { useState } from 'react';
import { CATEGORIES, GENDERS } from '../constants';
import type { Registration } from '../types';

interface RegistrationFormProps {
  onAddRegistration: (registration: Registration) => void;
}

// FIX: Moved InputField outside the component to prevent re-declaration on each render and fix type errors.
// It now accepts an `error` prop to display validation messages.
const InputField = ({ id, label, required, children, error }: { id: string; label: string; required?: boolean; children: React.ReactNode; error?: string }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-brand-subtext mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onAddRegistration }) => {
  const [formData, setFormData] = useState({
    documentNumber: '',
    licenseNumber: '',
    birthDate: '',
    fullName: '',
    category: CATEGORIES[0],
    club: '',
    sponsor: '',
    gender: GENDERS[0].value,
    email: '',
    mobileNumber: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.documentNumber.trim()) newErrors.documentNumber = 'El número de documento es obligatorio.';
    if (!formData.birthDate) newErrors.birthDate = 'La fecha de nacimiento es obligatoria.';
    if (!formData.fullName.trim()) newErrors.fullName = 'Los nombres y apellidos son obligatorios.';
    if (!formData.email.trim()) newErrors.email = 'El correo electrónico es obligatorio.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'El formato del correo electrónico es inválido.';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const newRegistration: Registration = {
        ...formData,
        id: new Date().toISOString() + Math.random(),
        registrationDate: new Date().toISOString(),
      };
      onAddRegistration(newRegistration);
      setSubmitted(true);
      // Reset form
      setFormData({
        documentNumber: '',
        licenseNumber: '',
        birthDate: '',
        fullName: '',
        category: CATEGORIES[0],
        club: '',
        sponsor: '',
        gender: GENDERS[0].value,
        email: '',
        mobileNumber: '',
      });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-brand-primary mb-6">Formulario de Inscripción</h2>
      {submitted && (
        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded-md" role="alert">
          <p className="font-bold">¡Éxito!</p>
          <p>El participante ha sido registrado correctamente.</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* FIX: Pass error prop to InputField */}
          <InputField id="documentNumber" label="Número de Documento" required error={errors.documentNumber}>
            <input type="text" id="documentNumber" name="documentNumber" value={formData.documentNumber} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" />
          </InputField>
          {/* FIX: Pass error prop to InputField */}
          <InputField id="licenseNumber" label="Número de Licencia" error={errors.licenseNumber}>
            <input type="text" id="licenseNumber" name="licenseNumber" value={formData.licenseNumber} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" />
          </InputField>
        </div>
        {/* FIX: Pass error prop to InputField */}
        <InputField id="fullName" label="Nombres y Apellidos" required error={errors.fullName}>
          <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" />
        </InputField>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* FIX: Pass error prop to InputField */}
          <InputField id="birthDate" label="Fecha de Nacimiento" required error={errors.birthDate}>
            <input type="date" id="birthDate" name="birthDate" value={formData.birthDate} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" />
          </InputField>
          {/* FIX: Pass error prop to InputField */}
          <InputField id="gender" label="Género" required error={errors.gender}>
            <select id="gender" name="gender" value={formData.gender} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary bg-white">
              {GENDERS.map(g => <option key={g.value} value={g.value}>{g.label} ({g.value})</option>)}
            </select>
          </InputField>
        </div>
        {/* FIX: Pass error prop to InputField */}
        <InputField id="category" label="Categoría" required error={errors.category}>
          <select id="category" name="category" value={formData.category} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary bg-white">
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </InputField>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* FIX: Pass error prop to InputField */}
          <InputField id="club" label="Club del Participante" error={errors.club}>
            <input type="text" id="club" name="club" value={formData.club} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" />
          </InputField>
          {/* FIX: Pass error prop to InputField */}
          <InputField id="sponsor" label="Patrocinador" error={errors.sponsor}>
            <input type="text" id="sponsor" name="sponsor" value={formData.sponsor} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" />
          </InputField>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* FIX: Pass error prop to InputField */}
          <InputField id="email" label="Correo Electrónico" required error={errors.email}>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" />
          </InputField>
          {/* FIX: Pass error prop to InputField */}
          <InputField id="mobileNumber" label="Número de Celular" error={errors.mobileNumber}>
            <input type="tel" id="mobileNumber" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary" />
          </InputField>
        </div>
        <div className="flex justify-end">
          <button type="submit" className="px-6 py-3 bg-brand-primary text-white font-bold rounded-md shadow-md hover:bg-brand-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors duration-200">
            Registrar Participante
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
