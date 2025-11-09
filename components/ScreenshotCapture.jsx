
import React, { useEffect } from 'react';
import html2canvas from 'html2canvas';

const ScreenshotCapture = () => {
  useEffect(() => {
    const takeScreenshot = async () => {
      try {
        const canvas = await html2canvas(document.body, { 
          useCORS: true, 
          backgroundColor: getComputedStyle(document.body).backgroundColor || '#ffffff',
          scale: 2,
          width: window.innerWidth,
          height: window.innerHeight,
          scrollX: 0,
          scrollY: 0,
          allowTaint: false,
          foreignObjectRendering: true
        });
        const ts = new Date().toISOString().replace(/[:.]/g, '-');
        canvas.toBlob((blob) => {
          if (!blob) {
            console.warn('[ScreenshotCapture] canvas.toBlob returned null');
            return;
          }
          try {
            if (window.parent) {
              window.parent.postMessage({
                type: 'nerd:screenshot-blob',
                name: 'nerd-screenshot-' + ts + '.png',
                mimeType: blob.type || 'image/png',
                blob
              }, '*');
            } else {
              console.warn('[ScreenshotCapture] window.parent not available');
            }
          } catch (err) {
            console.error('[ScreenshotCapture] Failed to postMessage screenshot blob', err);
          }
        }, 'image/png');
      } catch (e) {
        console.error('[ScreenshotCapture] Screenshot error', e);
      }
    };

    const handler = (event) => {
      if (!event || !event.data) return;
      if (event.data.type === 'nerd:take-screenshot') {
        setTimeout(() => takeScreenshot(), 1500);
      }
    };

    window.addEventListener('message', handler);
    setTimeout(() => {
      try {
        if (window.parent) {
          window.parent.postMessage({ type: 'nerd:ping' }, '*');
        }
      } catch (e) {
        console.warn('[ScreenshotCapture] ping failed', e);
      }
    }, 500);

    return () => window.removeEventListener('message', handler);
  }, []);

  return null;
};

export default ScreenshotCapture;
