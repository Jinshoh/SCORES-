import { useState, type ComponentType } from 'react';
import Score2Calculator from './calculators/Score2Calculator';
import Score2DiabetesCalculator from './calculators/Score2DiabetesCalculator';
import SecondaryPreventionCalculator from './calculators/SecondaryPreventionCalculator';
import NonHdlCalculator from './calculators/NonHdlCalculator';
import CkdEpiCalculator from './calculators/CkdEpiCalculator';
import BmiCalculator from './calculators/BmiCalculator';
import FindriscCalculator from './calculators/FindriscCalculator';
import Cha2ds2VascCalculator from './calculators/Cha2ds2VascCalculator';
import HasBledCalculator from './calculators/HasBledCalculator';

interface NavItem {
  id: string;
  label: string;
  component: ComponentType;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const NAV: NavGroup[] = [
  {
    title: 'Risque cardiovasculaire',
    items: [
      { id: 'score2', label: 'SCORE2 / SCORE2-OP', component: Score2Calculator },
      { id: 'score2-diabetes', label: 'SCORE2-Diabetes', component: Score2DiabetesCalculator },
      { id: 'secondary', label: 'Prévention secondaire (SMART/QRISK)', component: SecondaryPreventionCalculator },
    ],
  },
  {
    title: 'Biologie & anthropométrie',
    items: [
      { id: 'non-hdl', label: 'Non-HDL cholestérol', component: NonHdlCalculator },
      { id: 'ckd-epi', label: 'Clairance rénale (CKD-EPI)', component: CkdEpiCalculator },
      { id: 'bmi', label: 'IMC', component: BmiCalculator },
    ],
  },
  {
    title: 'Diabète',
    items: [{ id: 'findrisc', label: 'Risque de diabète de type 2 (FINDRISC)', component: FindriscCalculator }],
  },
  {
    title: 'Fibrillation atriale',
    items: [
      { id: 'cha2ds2vasc', label: 'CHA₂DS₂-VASc', component: Cha2ds2VascCalculator },
      { id: 'hasbled', label: 'HAS-BLED', component: HasBledCalculator },
    ],
  },
];

const ALL_ITEMS = NAV.flatMap((g) => g.items);

function App() {
  const [activeId, setActiveId] = useState('score2');
  const [navOpen, setNavOpen] = useState(false);

  const Active = ALL_ITEMS.find((i) => i.id === activeId)?.component ?? Score2Calculator;

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">❤️</span>
            <div>
              <div className="text-lg font-bold leading-tight text-stone-900">SCORES</div>
              <div className="text-xs leading-tight text-stone-400">Calculateurs de risque cardiovasculaire — ESC</div>
            </div>
          </div>
          <button
            type="button"
            className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-600 sm:hidden"
            onClick={() => setNavOpen((v) => !v)}
          >
            Menu
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6">
        <nav className={`w-72 shrink-0 sm:block ${navOpen ? 'block' : 'hidden'}`}>
          <div className="space-y-5 sm:sticky sm:top-20">
            {NAV.map((group) => (
              <div key={group.title}>
                <div className="mb-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-stone-400">
                  {group.title}
                </div>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveId(item.id);
                        setNavOpen(false);
                      }}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                        activeId === item.id
                          ? 'bg-rose-500 text-white shadow-sm'
                          : 'text-stone-600 hover:bg-white hover:text-stone-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </nav>

        <main className="min-w-0 flex-1">
          <Active />
        </main>
      </div>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs leading-relaxed text-stone-400">
          <p>
            Outil d'aide à la décision clinique basé sur les algorithmes et recommandations de la Société Européenne
            de Cardiologie (ESC), de l'EAS et de KDIGO. Il ne remplace ni le jugement clinique du professionnel de
            santé, ni les calculateurs officiels (score2.org, u-prevent.com). Les résultats doivent être interprétés
            dans le contexte clinique global du patient.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
