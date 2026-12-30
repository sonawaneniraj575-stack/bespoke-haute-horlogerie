import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, Lock } from 'lucide-react';
import { EDITIONS, SALONS } from '../data/horologyData';

interface PrivateViewingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivateViewingModal({
  isOpen,
  onClose,
}: PrivateViewingModalProps) {
  const [selectedSalon, setSelectedSalon] = useState(SALONS[0].id);
  const [selectedEdition, setSelectedEdition] = useState(EDITIONS[0].id);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    const code = Math.floor(1000 + Math.random() * 8999);
    setSubmittedRef(`VG-2026-${code}`);
  };

  const handleResetAndClose = () => {
    onClose();
    window.setTimeout(() => {
      setSubmittedRef(null);
      setFullName('');
      setEmail('');
      setNote('');
    }, 400);
  };

  const activeSalonObj = SALONS.find((s) => s.id === selectedSalon) ?? SALONS[0];
  const activeEditionObj =
    EDITIONS.find((e) => e.id === selectedEdition) ?? EDITIONS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="private-viewing-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0C0E]/86 px-4 py-6 backdrop-blur-lg"
          onClick={handleResetAndClose}
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[680px] overflow-y-auto border border-white/[0.1] bg-[#14161A] p-7 sm:p-11"
          >
            {/* Corner copper hairline accent */}
            <div className="pointer-events-none absolute top-0 left-0 h-px w-24 bg-[#C88A65]" />

            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close private viewing dialog"
              className="absolute top-6 right-6 p-2 text-[#8E9299] transition-colors duration-300 hover:text-[#F7F5F0] cursor-pointer focus:outline-none"
            >
              <X className="h-4 w-4 stroke-[1.25]" />
            </button>

            {submittedRef ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="py-10 text-center"
              >
                <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#C88A65]/60 text-[#C88A65]">
                  <Check className="h-5 w-5 stroke-[1.5]" />
                </div>
                <p className="font-tech text-[10px] font-light tracking-[0.3em] text-[#C88A65]">
                  DOSSIER REGISTERED
                </p>
                <h3
                  id="private-viewing-title"
                  className="mt-3 font-luxury text-[28px] tracking-[0.14em] text-[#F7F5F0]"
                >
                  APPOINTMENT REQUESTED
                </h3>
                <p className="mx-auto mt-4 max-w-[420px] font-tech text-[13px] font-light leading-[1.8] text-[#8E9299]">
                  Thank you, {fullName}. Our salon director in{' '}
                  <span className="text-[#F7F5F0]">{activeSalonObj.city}</span>{' '}
                  will contact you privately regarding{' '}
                  <span className="text-[#F7F5F0]">{activeEditionObj.ref}</span>{' '}
                  within twenty-four hours.
                </p>
                <div className="mx-auto mt-8 inline-flex items-center gap-4 border border-white/[0.08] bg-[#0B0C0E] px-6 py-3 font-tech text-[11px] font-light tracking-[0.24em] text-[#F7F5F0] tabular-nums">
                  <span className="text-[#8E9299]">REF</span>
                  <span className="text-[#C88A65]">{submittedRef}</span>
                </div>
                <div className="mt-9">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="border border-white/[0.14] px-7 py-3 font-tech text-[10.5px] font-light tracking-[0.26em] text-[#F7F5F0] transition-colors duration-300 hover:border-[#C88A65] hover:text-[#C88A65] cursor-pointer focus:outline-none"
                  >
                    RETURN TO VAULT
                  </button>
                </div>
              </motion.div>
            ) : (
              <div>
                <div className="flex items-center gap-2.5">
                  <Lock className="h-3 w-3 stroke-[1.3] text-[#C88A65]" />
                  <span className="font-tech text-[9.5px] font-light tracking-[0.3em] text-[#C88A65]">
                    PRIVATE SALON ACCESS
                  </span>
                </div>

                <h3
                  id="private-viewing-title"
                  className="mt-3 font-luxury text-[24px] tracking-[0.14em] text-[#F7F5F0] sm:text-[28px]"
                >
                  REQUEST PRIVATE VIEWING
                </h3>
                <p className="mt-2 font-tech text-[12.5px] font-light leading-[1.7] text-[#8E9299]">
                  Calibre VG-01 timepieces are presented exclusively by written
                  appointment. All inquiries remain strictly confidential.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  {/* Edition Selection */}
                  <div>
                    <label className="mb-2.5 block font-tech text-[9.5px] font-light tracking-[0.26em] text-[#8E9299]">
                      TIMEPIECE REFERENCE
                    </label>
                    <div className="grid grid-cols-1 gap-px bg-white/[0.08] sm:grid-cols-2">
                      {EDITIONS.map((edition) => {
                        const active = selectedEdition === edition.id;
                        return (
                          <button
                            key={edition.id}
                            type="button"
                            onClick={() => setSelectedEdition(edition.id)}
                            className={`flex flex-col items-start p-4 text-left transition-colors duration-300 cursor-pointer focus:outline-none ${
                              active
                                ? 'bg-[#C88A65]/12 text-[#F7F5F0]'
                                : 'bg-[#0B0C0E] text-[#8E9299] hover:text-[#F7F5F0]'
                            }`}
                          >
                            <span className="font-tech text-[9.5px] font-light tracking-[0.22em] text-[#C88A65]">
                              {edition.ref}
                            </span>
                            <span className="mt-1 font-luxury text-[14px] tracking-[0.1em] text-[#F7F5F0]">
                              {edition.name}
                            </span>
                            <span className="mt-1 font-tech text-[10.5px] font-light text-[#8E9299]">
                              {edition.allocation}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Salon Location */}
                  <div>
                    <label className="mb-2.5 block font-tech text-[9.5px] font-light tracking-[0.26em] text-[#8E9299]">
                      PREFERRED SALON
                    </label>
                    <div className="grid grid-cols-2 gap-px bg-white/[0.08]">
                      {SALONS.map((salon) => {
                        const active = selectedSalon === salon.id;
                        return (
                          <button
                            key={salon.id}
                            type="button"
                            onClick={() => setSelectedSalon(salon.id)}
                            className={`flex flex-col items-start px-4 py-3 text-left transition-colors duration-300 cursor-pointer focus:outline-none ${
                              active
                                ? 'bg-[#C88A65]/12 text-[#F7F5F0]'
                                : 'bg-[#0B0C0E] text-[#8E9299] hover:text-[#F7F5F0]'
                            }`}
                          >
                            <span className="font-tech text-[12px] font-normal tracking-[0.06em]">
                              {salon.city}
                            </span>
                            <span className="mt-0.5 font-tech text-[10px] font-light text-[#8E9299]">
                              {salon.address}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Identity Inputs */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="viewer-name"
                        className="mb-2 block font-tech text-[9.5px] font-light tracking-[0.26em] text-[#8E9299]"
                      >
                        FULL NAME
                      </label>
                      <input
                        id="viewer-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Henri Delacroix"
                        className="w-full border-b border-white/[0.14] bg-transparent pb-2.5 font-tech text-[13px] font-light text-[#F7F5F0] placeholder:text-[#8E9299]/40 transition-colors duration-300 focus:border-[#C88A65] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="viewer-email"
                        className="mb-2 block font-tech text-[9.5px] font-light tracking-[0.26em] text-[#8E9299]"
                      >
                        PRIVATE EMAIL
                      </label>
                      <input
                        id="viewer-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@domain.ch"
                        className="w-full border-b border-white/[0.14] bg-transparent pb-2.5 font-tech text-[13px] font-light text-[#F7F5F0] placeholder:text-[#8E9299]/40 transition-colors duration-300 focus:border-[#C88A65] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="viewer-note"
                      className="mb-2 block font-tech text-[9.5px] font-light tracking-[0.26em] text-[#8E9299]"
                    >
                      PREFERRED DATES OR NOTES (OPTIONAL)
                    </label>
                    <input
                      id="viewer-note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Available late January in Geneva"
                      className="w-full border-b border-white/[0.14] bg-transparent pb-2.5 font-tech text-[13px] font-light text-[#F7F5F0] placeholder:text-[#8E9299]/40 transition-colors duration-300 focus:border-[#C88A65] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-3 sm:flex-row sm:items-center">
                    <span className="font-tech text-[10px] font-light tracking-[0.16em] text-[#8E9299]">
                      Encrypted submission · No obligation
                    </span>
                    <button
                      type="submit"
                      className="w-full border border-[#C88A65] bg-[#C88A65]/12 px-8 py-3 font-tech text-[10.5px] font-normal tracking-[0.26em] text-[#F7F5F0] transition-colors duration-300 hover:bg-[#C88A65] hover:text-[#0B0C0E] sm:w-auto cursor-pointer focus:outline-none"
                    >
                      SUBMIT REQUEST
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
