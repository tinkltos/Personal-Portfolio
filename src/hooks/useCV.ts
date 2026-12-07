import { useCallback, useState } from 'react';
import { generateCV } from '../utils/generateCV';

export function useCV() {
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const downloadCV = useCallback(async (filename = 'Taras_Lytvynskyi_CV.pdf') => {
    setGenerating(true);
    setError(null);

    try {
      const pdfBytes = await generateCV();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to generate CV. Please try again.');
      console.error('CV generation error:', err);
    } finally {
      setGenerating(false);
    }
  }, []);

  return { downloadCV, generating, error };
}