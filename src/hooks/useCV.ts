import { useCallback, useState } from 'react';

export function useCV() {
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const downloadCV = useCallback(async (filename = 'Taras_Lytvynskyi_CV.pdf') => {
    setGenerating(true);
    setError(null);

    try {
      const response = await fetch('/cv.pdf');
      if (!response.ok) {
        throw new Error('Failed to fetch CV');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to download CV. Please try again.');
      console.error('CV download error:', err);
    } finally {
      setGenerating(false);
    }
  }, []);

  return { downloadCV, generating, error };
}