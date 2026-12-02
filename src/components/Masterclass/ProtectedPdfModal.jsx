import React, { useEffect, useRef, useState } from 'react';
import { X, ZoomIn, ZoomOut, ShieldAlert, Lock, FileSpreadsheet } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import * as XLSX from 'xlsx';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

const ProtectedPdfModal = ({ note, onClose, inline = false }) => {
  const containerRef = useRef(null);
  const viewportRef = useRef(null);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(inline ? 1 : 1.25);
  const [error, setError] = useState('');
  const [excelSheets, setExcelSheets] = useState([]);
  const [activeSheetIdx, setActiveSheetIdx] = useState(0);

  const isExcel = /\.(xlsx|xls|csv)$/i.test(note?.fileUrl || '');

  // Lock body scroll (modal mode only) & handle Escape / download-print shortcuts
  useEffect(() => {
    if (!note) return;

    const prevOverflow = document.body.style.overflow;
    if (!inline) {
      document.body.style.overflow = 'hidden';
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'c', 'u', 'a'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [note, onClose, inline]);

  // Reset inner preview scroll position when switching notes
  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
    }
  }, [note?.id, note?.fileUrl]);

  // Load and render PDF pages or Excel sheets
  useEffect(() => {
    if (!note?.fileUrl) return;

    let cancelled = false;
    let pdfDoc = null;
    let loadingTask = null;

    if (isExcel) {
      setNumPages(0);
      setActiveSheetIdx(0);
      if (containerRef.current) containerRef.current.innerHTML = '';

      const loadExcel = async () => {
        setError('');
        try {
          const response = await fetch(encodeURI(note.fileUrl));
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const arrayBuffer = await response.arrayBuffer();
          if (cancelled) return;

          const workbook = XLSX.read(arrayBuffer, { type: 'array' });
          const parsedSheets = workbook.SheetNames.map((sheetName) => {
            const sheet = workbook.Sheets[sheetName];
            const rawRows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
            const nonEmptyRows = rawRows.filter(
              (row) => Array.isArray(row) && row.some((cell) => String(cell).trim() !== '')
            );
            return {
              name: sheetName,
              rows: nonEmptyRows,
            };
          });

          if (!cancelled) {
            setExcelSheets(parsedSheets);
          }
        } catch (err) {
          if (!cancelled) {
            setExcelSheets([]);
            setError('Unable to load protected spreadsheet. Please try again.');
            console.error(err);
          }
        }
      };

      loadExcel();
      return () => {
        cancelled = true;
      };
    }

    setExcelSheets([]);

    const renderPdf = async () => {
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

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const containerWidth = container.clientWidth ? container.clientWidth - 24 : 800;

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum += 1) {
          if (cancelled) return;
          const page = await pdfDoc.getPage(pageNum);
          const baseViewport = page.getViewport({ scale: 1 });
          const fitToWidthScale = containerWidth / baseViewport.width;
          const fitScale = inline
            ? Math.min(Math.max(fitToWidthScale * scale, 1.25), 1.8)
            : Math.min(scale, fitToWidthScale);
          const finalScale = Math.max(fitScale, 0.7);
          const viewport = page.getViewport({ scale: finalScale });

          const pageWrapper = document.createElement('div');
          pageWrapper.className =
            'relative mx-auto mb-5 bg-white rounded-xl shadow-lg overflow-hidden select-none';
          pageWrapper.style.width = inline && scale <= 1 ? '80%' : `${Math.floor(viewport.width)}px`;
          pageWrapper.style.maxWidth = '100%';

          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = '100%';
          canvas.style.height = 'auto';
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
      } catch (err) {
        if (!cancelled) {
          setError('Unable to load protected document. Please try again.');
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
  }, [note, scale, inline, isExcel]);

  if (!note) return null;

  const activeSheet = excelSheets[activeSheetIdx] || null;
  const activeHeaderRow = activeSheet?.rows?.[0] || [];
  const activeBodyRows = activeSheet?.rows?.slice(1) || [];
  const maxCols = activeSheet?.rows?.reduce((max, row) => Math.max(max, row.length), 0) || 0;

  return (
    <div
      className={
        inline
          ? "rounded-2xl border border-gray-200 bg-white shadow-xl overflow-hidden flex flex-col select-none print:hidden font-['Satoshi',sans-serif]"
          : "fixed inset-0 z-[9999] bg-[#0f172a]/95 backdrop-blur-md flex flex-col select-none print:hidden font-['Satoshi',sans-serif]"
      }
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Top Toolbar (No Download, No Print) */}
      <div
        className={`flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b shrink-0 ${
          inline
            ? 'bg-[#fcfaf2] border-gray-200 text-[#0f172a]'
            : 'bg-[#0f172a] border-white/10 text-white'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              inline
                ? 'bg-[#ECAB00]/15 border border-[#ECAB00]/40 text-[#b45309]'
                : 'bg-[#ECAB00]/15 border border-[#ECAB00]/30 text-[#ECAB00]'
            }`}
          >
            {isExcel ? <FileSpreadsheet className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          </div>
          <div className="min-w-0">
            <h3 className={`text-sm sm:text-base font-black truncate ${inline ? 'text-[#0f172a]' : 'text-white'}`}>
              {note.title}
            </h3>
            <p className={`text-xs ${inline ? 'text-gray-500' : 'text-gray-400'}`}>
              {isExcel
                ? `Protected Excel View${excelSheets.length > 0 ? ` • ${excelSheets.length} Sheet${excelSheets.length > 1 ? 's' : ''}` : ''}${activeSheet ? ` • ${activeSheet.rows.length} Rows` : ''} • Download & Print Disabled`
                : `Protected View Only ${numPages > 0 ? `• ${numPages} Pages` : ''} • Download & Print Disabled`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.8, Number((s - 0.15).toFixed(2))))}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              inline ? 'bg-white border border-gray-200 hover:bg-gray-100 text-[#0f172a]' : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(2, Number((s + 0.15).toFixed(2))))}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              inline ? 'bg-white border border-gray-200 hover:bg-gray-100 text-[#0f172a]' : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="ml-1 px-3.5 py-2 rounded-lg bg-[#0f172a] hover:bg-[#ECAB00] text-white hover:text-[#0f172a] font-black text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>
      </div>

      {/* Document Viewport */}
      <div
        ref={viewportRef}
        className={`relative px-2 sm:px-5 py-6 overflow-y-auto ${
          inline ? 'max-h-[85vh] bg-slate-50' : 'flex-1 bg-slate-900'
        }`}
      >
        {/* Note Overview Banner Inside Reader */}
        <div
          className={`max-w-4xl mx-auto mb-6 p-5 sm:p-6 rounded-2xl border shadow-sm ${
            inline ? 'bg-white border-gray-200 text-[#0f172a]' : 'bg-[#0f172a] border-white/10 text-white shadow-lg'
          }`}
        >
          <span
            className={`inline-block text-xs font-bold uppercase tracking-wider mb-1.5 ${
              inline ? 'text-[#b45309]' : 'text-[#ECAB00]'
            }`}
          >
            {note.tag}
          </span>
          <h4 className={`text-lg sm:text-xl font-black mb-2 ${inline ? 'text-[#0f172a]' : 'text-white'}`}>
            {note.title}
          </h4>
          {note.description && (
            <p className={`text-sm leading-relaxed mb-2 ${inline ? 'text-gray-700' : 'text-gray-200'}`}>
              {note.description}
            </p>
          )}
          {note.extendedDescription && (
            <p className={`text-xs sm:text-sm leading-relaxed ${inline ? 'text-gray-500' : 'text-gray-400'}`}>
              {note.extendedDescription}
            </p>
          )}
        </div>

        {error && (
          <div
            className={`max-w-md mx-auto my-16 p-6 rounded-2xl border text-center ${
              inline ? 'bg-red-50 border-red-200 text-red-700' : 'bg-red-500/10 border-red-500/30 text-red-200'
            }`}
          >
            <ShieldAlert className={`w-8 h-8 mx-auto mb-2 ${inline ? 'text-red-500' : 'text-red-400'}`} />
            <p className="text-sm font-bold">{error}</p>
          </div>
        )}

        {isExcel && activeSheet && !error && (
          <div className={`${inline ? 'w-[92%] sm:w-[88%]' : 'max-w-5xl'} mx-auto rounded-2xl bg-white border border-gray-200 shadow-lg overflow-hidden`}>
            {excelSheets.length > 1 && (
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#fcfaf2] border-b border-gray-200 overflow-x-auto no-scrollbar">
                {excelSheets.map((sheet, idx) => (
                  <button
                    key={sheet.name}
                    type="button"
                    onClick={() => setActiveSheetIdx(idx)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      idx === activeSheetIdx
                        ? 'bg-[#0f172a] text-white shadow-xs'
                        : 'bg-white text-[#0f172a] border border-gray-200 hover:border-[#ECAB00]'
                    }`}
                  >
                    {sheet.name}
                  </button>
                ))}
              </div>
            )}

            <div className="overflow-auto no-scrollbar max-h-[65vh]">
              <table
                className="w-full border-collapse text-left"
                style={{ fontSize: `${Math.round(13 * Math.min(Math.max(scale, 0.8), 1.6))}px` }}
              >
                {activeHeaderRow.length > 0 && (
                  <thead className="sticky top-0 z-10 bg-[#0f172a] text-white">
                    <tr>
                      <th className="px-3 py-2.5 text-center font-bold border-b border-r border-white/15 w-10 text-gray-400">
                        #
                      </th>
                      {Array.from({ length: maxCols }).map((_, colIdx) => (
                        <th
                          key={colIdx}
                          className="px-3.5 py-2.5 font-bold border-b border-r border-white/15 whitespace-nowrap"
                        >
                          {String(activeHeaderRow[colIdx] ?? '')}
                        </th>
                      ))}
                    </tr>
                  </thead>
                )}
                <tbody>
                  {activeBodyRows.map((row, rowIdx) => (
                    <tr key={rowIdx} className="even:bg-slate-50/80 hover:bg-[#fcfaf2] transition-colors">
                      <td className="px-3 py-2 text-center font-bold text-gray-400 bg-slate-100/80 border-b border-r border-gray-200 select-none">
                        {rowIdx + 1}
                      </td>
                      {Array.from({ length: maxCols }).map((__, colIdx) => (
                        <td
                          key={colIdx}
                          className="px-3.5 py-2 text-gray-800 border-b border-r border-gray-200 align-top min-w-[120px] max-w-[360px] break-words"
                        >
                          {String(row[colIdx] ?? '')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div
          ref={containerRef}
          className={`${inline ? 'w-full' : 'max-w-4xl'} mx-auto ${isExcel ? 'hidden' : ''}`}
        />
      </div>
    </div>
  );
};

export default ProtectedPdfModal;
