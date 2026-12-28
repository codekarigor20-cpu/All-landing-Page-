import { useState } from 'react';
import LandingPageOne from './components/LandingPageOne';
import LandingPageTwo from './components/LandingPageTwo';
import LandingPageThree from './components/LandingPageThree';
import LandingPageFour from './components/LandingPageFour';
import LandingPageFive from './components/LandingPageFive';
import LandingPageSix from './components/LandingPageSix';
import LandingPageSeven from './components/LandingPageSeven';
import LandingPageEight from './components/LandingPageEight';

type ActivePage =
  | 'page1'
  | 'page2'
  | 'page3'
  | 'page4'
  | 'page5'
  | 'page6'
  | 'page7'
  | 'page8'
  | null;

const PAGE_LIST: Array<{ id: Exclude<ActivePage, null>; label: string }> = [
  { id: 'page1', label: 'landing page 1' },
  { id: 'page2', label: 'landing page 2' },
  { id: 'page3', label: 'landing page 3' },
  { id: 'page4', label: 'landing page 4' },
  { id: 'page5', label: 'landing page 5' },
  { id: 'page6', label: 'landing page 6' },
  { id: 'page7', label: 'landing page 7' },
  { id: 'page8', label: 'landing page 8' },
];

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(null);

  const openPage = (page: Exclude<ActivePage, null>) => {
    setActivePage(page);
    window.scrollTo({ top: 0 });
  };

  const goBack = () => setActivePage(null);

  if (activePage === 'page1') return <LandingPageOne onBack={goBack} />;
  if (activePage === 'page2') return <LandingPageTwo onBack={goBack} />;
  if (activePage === 'page3') return <LandingPageThree onBack={goBack} />;
  if (activePage === 'page4') return <LandingPageFour onBack={goBack} />;
  if (activePage === 'page5') return <LandingPageFive onBack={goBack} />;
  if (activePage === 'page6') return <LandingPageSix onBack={goBack} />;
  if (activePage === 'page7') return <LandingPageSeven onBack={goBack} />;
  if (activePage === 'page8') return <LandingPageEight onBack={goBack} />;

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4 px-4 py-10">
      {PAGE_LIST.map((page) => (
        <button
          key={page.id}
          type="button"
          onClick={() => openPage(page.id)}
          className="text-xl text-[#111111] hover:underline underline-offset-4 cursor-pointer py-1 px-2"
        >
          {page.label}
        </button>
      ))}
    </div>
  );
}
