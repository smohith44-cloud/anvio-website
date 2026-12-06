import { useState } from 'react';
import { ClipboardList, X } from 'lucide-react';
import { company } from '../../data/company';
import { products } from '../../data/products';
import { workshops } from '../../data/workshops';
import { projects } from '../../data/projects';
import { team } from '../../data/team';

export function DevChecklist() {
  const [open, setOpen] = useState(false);

  const items = [
    !company.contact.email && 'Company email (src/data/company.js)',
    !company.contact.phone && 'Company phone (src/data/company.js)',
    !company.contact.location && 'Office location (src/data/company.js)',
    !company.contact.socials?.linkedin && 'LinkedIn URL (src/data/company.js)',
    !company.contact.socials?.instagram && 'Instagram URL (src/data/company.js)',
    ...products.flatMap((p) => [
      !p.logo?.src && `${p.name} logo (src/data/products.js)`,
      (!p.screenshots || p.screenshots.length === 0) && `${p.name} screenshots (src/data/products.js)`,
      !p.status && `${p.name} status (src/data/products.js)`,
    ]),
    ...workshops.flatMap((w) => [
      !w.description && `${w.title} description (src/data/workshops.js)`,
      !w.logistics && `${w.title} date/venue/fee (src/data/workshops.js)`,
    ]),
    projects.length === 0 && 'Project case studies (src/data/projects.js)',
    team.some((m) => !m.linkedin || m.linkedin === 'none') && 'Optional team LinkedIn URLs (src/data/team.js)',
    'Formspree/EmailJS endpoint (src/utils/submitForm.js)',
  ].filter(Boolean);

  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-[6px] border border-[var(--accent-amber-dark)]/50 bg-[#0A1020]/95 px-3 font-mono text-xs text-[var(--accent-amber-dark)] shadow-lg backdrop-blur-md"
        >
          <ClipboardList className="h-3.5 w-3.5" />
          <span>Dev Checklist ({items.length})</span>
        </button>
      ) : (
        <div className="w-80 max-w-[90vw] rounded-lg border border-[var(--border-dark)] bg-[#0A1020] p-4 text-xs text-[var(--text-dark-primary)] shadow-2xl">
          <div className="mb-3 flex items-center justify-between border-b border-[var(--border-dark)] pb-2">
            <span className="font-mono font-semibold uppercase tracking-wider text-[var(--accent-amber-dark)]">
              Missing Content ({items.length})
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close dev checklist"
              className="rounded p-1 text-[var(--text-dark-muted)] hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <ul className="max-h-60 space-y-1.5 overflow-y-auto pr-1 text-[var(--text-dark-muted)]">
            {items.map((item) => (
              <li key={item} className="leading-snug">
                &bull; {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
