import { NAV_ITEMS } from './Navbar';

interface SectionProgressProps {
  activeSection: string;
}

const ALL_STATIONS = [{ id: 'hero', label: 'Hero' }, ...NAV_ITEMS];

export function SectionProgress({ activeSection }: SectionProgressProps) {
  return (
    <aside
      aria-label="Section progress"
      className="fixed right-5 top-1/2 z-30 hidden xl:flex -translate-y-1/2 flex-col items-end gap-3"
    >
      {ALL_STATIONS.map((station) => {
        const isActive = activeSection === station.id;
        return (
          <a
            key={station.id}
            href={`#${station.id}`}
            aria-label={`Jump to ${station.label}`}
            className="group flex items-center gap-2.5 py-0.5 focus:outline-none"
          >
            <span
              className={`font-mono-label text-[10px] uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'opacity-100 text-cyan-300 translate-x-0'
                  : 'opacity-0 translate-x-2 text-slate-400 group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {station.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-2.5 w-2.5 bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_10px_rgba(34,211,238,0.85)]'
                  : 'h-1.5 w-1.5 bg-white/25 group-hover:bg-cyan-400/70'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
