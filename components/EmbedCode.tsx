
import React, { useState } from 'react';

const EmbedCode: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const embedCode = `<iframe src="${window.location.href}" width="100%" height="800" frameborder="0" title="Sistema de Registro"></iframe>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-brand-primary mb-4">Insertar en Página Web</h2>
      <p className="text-brand-subtext mb-6">
        Copie y pegue el siguiente código HTML en su sitio web para mostrar este formulario de registro.
        Puede ajustar los valores de `width` (ancho) y `height` (alto) según sus necesidades.
      </p>
      <div className="relative bg-gray-100 p-4 rounded-md border border-gray-200">
        <pre className="text-sm text-gray-800 whitespace-pre-wrap break-all">
          <code>{embedCode}</code>
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 px-3 py-1 bg-brand-primary text-white text-xs font-semibold rounded-md hover:bg-brand-accent transition-colors"
        >
          {copied ? '¡Copiado!' : 'Copiar'}
        </button>
      </div>
    </div>
  );
};

export default EmbedCode;
