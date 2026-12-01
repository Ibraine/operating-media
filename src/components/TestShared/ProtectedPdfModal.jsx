import React, { useEffect, useRef, useState } from 'react';
import { X, ZoomIn, ZoomOut, ShieldAlert, Lock, Loader2 } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

const ProtectedPdfModal = ({ note, onClose }) => {
  const containerRef = useRef(null);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1.25);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isShielded, setIsShielded] = useState(false);

  // Lock body scroll & block keyboard shortcuts / focus loss
  useEffect(() => {
    if (!note) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        setIsShielded(true);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'c', 'u', 'a'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        e.stopPropagation();
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && ['s', '3', '4', '5', 'i'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        setIsShielded(true);
      }
    };

    const handleBlur = () => setIsShielded(true);
    const handleFocus = () => setIsShielded(false);
    const handleVisibility = () => {
      setIsShielded(document.hidden);
    };

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [note, onClose]);

  // Load and render PDF pages to protected canvases
  useEffect(() => {
    if (!note?.fileUrl) return;

    let cancelled = false;
    let pdfDoc = null;
    let loadingTask = null;

    const renderPdf = async () => {
      setLoading(true);
      setError('');
      try {
        loadingTask = pdfjsLib.getDocument({
          url: encodeURI(note.fileUrl),
          disableStream: false,
        });
        pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        setNumPages(pdfDoc.numPages);
        const container = containerRef.current;
        if (!container) return;
        container.innerHTML = '';

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const containerWidth = container.clientWidth ? container.clientWidth - 24 : 800;

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum += 1) {
          if (cancelled) return;
          const page = await pdfDoc.getPage(pageNum);
          const baseViewport = page.getViewport({ scale: 1 });
          const fitScale = Math.min(scale, containerWidth / baseViewport.width);
          const finalScale = Math.max(fitScale, 0.7);
          const viewport = page.getViewport({ scale: finalScale });

          const pageWrapper = document.createElement('div');
          pageWrapper.className =
            'relative mx-auto mb-5 bg-white rounded-xl shadow-lg overflow-hidden select-none';
          pageWrapper.style.width = `${Math.floor(viewport.width)}px`;
          pageWrapper.style.maxWidth = '100%';

          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;
          canvas.style.display = 'block';
          canvas.style.pointerEvents = 'none';

          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          await page.render({ canvasContext: ctx, viewport }).promise;

          // Subtle embedded watermark on canvas
          ctx.save();
          ctx.globalAlpha = 0.08;
          ctx.font = 'bold 16px sans-serif';
          ctx.fillStyle = '#0f172a';
          ctx.translate(viewport.width / 2, viewport.height / 2);
          ctx.rotate(-Math.PI / 6);
          ctx.textAlign = 'center';
          ctx.fillText('OPERATING MEDIA • PROTECTED NOTES', 0, 0);
          ctx.restore();

          // Transparent blocker layer preventing image save/drag
          const blocker = document.createElement('div');
          blocker.className = 'absolute inset-0 z-10 select-none';
          blocker.oncontextmenu = (ev) => ev.preventDefault();
          blocker.ondragstart = (ev) => ev.preventDefault();

          pageWrapper.appendChild(canvas);
          pageWrapper.appendChild(blocker);
          container.appendChild(pageWrapper);
        }
        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          setError('Unable to load protected document. Please try again.');
          setLoading(false);
          console.error(err);
        }
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
      try {
        if (pdfDoc) pdfDoc.destroy();
        else if (loadingTask) loadingTask.destroy();
      } catch {
        // Ignore cleanup errors if unmounted mid-load
      }
    };
  }, [note, scale]);

  if (!note) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] bg-[#0f172a]/95 backdrop-blur-md flex flex-col select-none print:hidden font-['Satoshi',sans-serif]"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Top Toolbar (No Download, No Print) */}
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#0f172a] border-b border-white/10 text-white shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#ECAB00]/15 border border-[#ECAB00]/30 text-[#ECAB00] flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-black text-white truncate">{note.title}</h3>
            <p className="text-[11px] text-gray-400">
              Protected View Only {numPages > 0 ? `• ${numPages} Pages` : ''} • Download &amp; Print Disabled
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.8, Number((s - 0.15).toFixed(2))))}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(2, Number((s + 0.15).toFixed(2))))}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="ml-1 px-3 py-2 rounded-lg bg-[#ECAB00] hover:bg-white text-[#0f172a] font-black text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>
      </div>

      {/* Document Viewport */}
      <div className="relative flex-1 overflow-y-auto px-3 sm:px-6 py-6 bg-slate-900">
        {/* Note Overview Banner Inside Reader */}
        <div
          className={`max-w-4xl mx-auto mb-6 p-5 sm:p-6 rounded-2xl bg-[#0f172a] border border-white/10 shadow-lg transition-opacity duration-150 ${
            isShielded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#ECAB00] mb-1.5">
            {note.tag}
          </span>
          <h4 className="text-base sm:text-xl font-black text-white mb-2">
            {note.title}
          </h4>
          {note.description && (
            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed mb-2">
              {note.description}
            </p>
          )}
          {note.extendedDescription && (
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              {note.extendedDescription}
            </p>
          )}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-white gap-3">
            <Loader2 className="w-8 h-8 text-[#ECAB00] animate-spin" />
            <p className="text-sm font-semibold text-gray-300">Loading protected notes...</p>
          </div>
        )}

        {error && (
          <div className="max-w-md mx-auto my-16 p-6 rounded-2xl bg-red-500/10 border border-red-500/30 text-center text-red-200">
            <ShieldAlert className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <p className="text-sm font-bold">{error}</p>
          </div>
        )}

        <div
          ref={containerRef}
          className={`max-w-4xl mx-auto transition-opacity duration-150 ${
            isShielded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
      </div>
    </div>
  );
};

export default ProtectedPdfModal;
