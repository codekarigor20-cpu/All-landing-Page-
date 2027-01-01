import { useState } from 'react';
import LandingPageOne from './components/LandingPageOne';
import LandingPageTwo from './components/LandingPageTwo';
import LandingPageThree from './components/LandingPageThree';
import LandingPageFour from './components/LandingPageFour';
import LandingPageFive from './components/LandingPageFive';
import LandingPageSix from './components/LandingPageSix';
import LandingPageSeven from './components/LandingPageSeven';
import LandingPageEight from './components/LandingPageEight';
import LandingPageNine from './components/LandingPageNine';
import LandingPageTen from './components/LandingPageTen';
import LandingPageEleven from './components/LandingPageEleven';
import LandingPageTwelve from './components/LandingPageTwelve';
import LandingPageThirteen from './components/LandingPageThirteen';
import LandingPageFourteen from './components/LandingPageFourteen';
import LandingPageFifteen from './components/LandingPageFifteen';
import LandingPageSixteen from './components/LandingPageSixteen';
import LandingPageSeventeen from './components/LandingPageSeventeen';
import LandingPageEighteen from './components/LandingPageEighteen';
import LandingPageNineteen from './components/LandingPageNineteen';
import LandingPageTwenty from './components/LandingPageTwenty';
import LandingPageTwentyOne from './components/LandingPageTwentyOne';
import LandingPageTwentyTwo from './components/LandingPageTwentyTwo';
import LandingPageTwentyThree from './components/LandingPageTwentyThree';
import LandingPageTwentyFour from './components/LandingPageTwentyFour';
import LandingPageTwentyFive from './components/LandingPageTwentyFive';
import LandingPageTwentySix from './components/LandingPageTwentySix';
import LandingPageTwentySeven from './components/LandingPageTwentySeven';
import LandingPageTwentyEight from './components/LandingPageTwentyEight';

type ActivePage =
  | 'page1'
  | 'page2'
  | 'page3'
  | 'page4'
  | 'page5'
  | 'page6'
  | 'page7'
  | 'page8'
  | 'page9'
  | 'page10'
  | 'page11'
  | 'page12'
  | 'page13'
  | 'page14'
  | 'page15'
  | 'page16'
  | 'page17'
  | 'page18'
  | 'page19'
  | 'page20'
  | 'page21'
  | 'page22'
  | 'page23'
  | 'page24'
  | 'page25'
  | 'page26'
  | 'page27'
  | 'page28'
  | null;

type CategoryId =
  | 'organic-pantry'
  | 'traditional-food'
  | 'herbal-health'
  | 'fashion'
  | 'gadgets'
  | 'skincare-haircare'
  | 'mens-accessories'
  | 'pain-comfort'
  | 'kitchen-home'
  | 'mens-wellness';

interface CategoryGroup {
  id: CategoryId;
  label: string;
  pages: Array<{ id: Exclude<ActivePage, null>; label: string }>;
}

const CATEGORIES: CategoryGroup[] = [
  {
    id: 'organic-pantry',
    label: 'ঘি, তেল ও মধু-বাদাম',
    pages: [
      { id: 'page26', label: 'landing page 26 — খাঁটি পাবনার দানাদার গাওয়া ঘি' },
      { id: 'page27', label: 'landing page 27 — কাঠের ঘানি-ভাঙা সরিষার তেল' },
      { id: 'page28', label: 'landing page 28 — সুন্দরবনের মধু ও হানি নাটস' },
    ],
  },
  {
    id: 'traditional-food',
    label: 'মধু, গুড় ও লাল চাল',
    pages: [
      { id: 'page1', label: 'landing page 1 — কালোজিরা ফুলের মধু' },
      { id: 'page2', label: 'landing page 2 — লাল চাল' },
      { id: 'page6', label: 'landing page 6 — খেজুরের গুড় ও পাটালি' },
    ],
  },
  {
    id: 'herbal-health',
    label: 'ভেষজ পাউডার ও প্রাকৃতিক স্বাস্থ্য',
    pages: [
      { id: 'page4', label: 'landing page 4 — সজনে পাতার গুড়া' },
      { id: 'page7', label: 'landing page 7 — বিটরুট পাউডার' },
      { id: 'page8', label: 'landing page 8 — নো-গ্যাস পাউডার' },
    ],
  },
  {
    id: 'fashion',
    label: 'পোশাক ও ফ্যাশন',
    pages: [
      { id: 'page3', label: 'landing page 3 — নামাজের খিমার' },
      { id: 'page9', label: 'landing page 9 — ইজিপশিয়ান কটন পাঞ্জাবি' },
      { id: 'page10', label: 'landing page 10 — ঢাকাই জামদানি শাড়ি' },
    ],
  },
  {
    id: 'gadgets',
    label: 'গ্যাজেট ও ইলেকট্রনিক্স',
    pages: [
      { id: 'page11', label: 'landing page 11 — HD ব্লুটুথ কলিং স্মার্টওয়াচ' },
      { id: 'page12', label: 'landing page 12 — ভিন্টেজ T9 মেটাল ট্রিমার' },
      { id: 'page13', label: 'landing page 13 — ৩৬০° ওয়াইফাই সিকিউরিটি ক্যামেরা' },
    ],
  },
  {
    id: 'skincare-haircare',
    label: 'স্কিনকেয়ার ও হেয়ার কেয়ার',
    pages: [
      { id: 'page14', label: 'landing page 14 — ৪২ উপাদানের ভেষজ হেয়ার অয়েল' },
      { id: 'page15', label: 'landing page 15 — ভিটামিন-সি গ্লো ফেস সিরাম' },
      { id: 'page16', label: 'landing page 16 — হার্বাল নাইট রিপেয়ার ক্রিম' },
    ],
  },
  {
    id: 'mens-accessories',
    label: 'পুরুষদের অ্যাক্সেসরিজ',
    pages: [
      { id: 'page23', label: 'landing page 23 — খাঁটি চামড়ার ওয়ালেট' },
      { id: 'page24', label: 'landing page 24 — ওয়াটারপ্রুফ অ্যান্টি-থেফট ব্যাকপ্যাক' },
      { id: 'page25', label: 'landing page 25 — ক্রোনোগ্রাফ রিস্টওয়াচ' },
    ],
  },
  {
    id: 'pain-comfort',
    label: 'ব্যথা নিরাময় ও কমফোর্ট',
    pages: [
      { id: 'page19', label: 'landing page 19 — অর্থোপেডিক মেমোরি ফোম বালিশ' },
      { id: 'page20', label: 'landing page 20 — ম্যাগনেটিক পশ্চার বেল্ট' },
      { id: 'page21', label: 'landing page 21 — ইলেকট্রিক গরম পানির সেঁক ব্যাগ' },
      { id: 'page22', label: 'landing page 22 — ডিপ টিস্যু ম্যাসাজ গান' },
    ],
  },
  {
    id: 'kitchen-home',
    label: 'কিচেন ও হোম অ্যাপ্লায়েন্স',
    pages: [
      { id: 'page17', label: 'landing page 17 — পোর্টেবল জুসার ব্লেন্ডার' },
      { id: 'page18', label: 'landing page 18 — ১৪-ইন-১ ভেজিটেবল চপার সেট' },
    ],
  },
  {
    id: 'mens-wellness',
    label: 'মেনস ওয়েলনেস',
    pages: [
      { id: 'page5', label: 'landing page 5 — অরিজিনাল ভিগা স্প্রে' },
    ],
  },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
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
  if (activePage === 'page9') return <LandingPageNine onBack={goBack} />;
  if (activePage === 'page10') return <LandingPageTen onBack={goBack} />;
  if (activePage === 'page11') return <LandingPageEleven onBack={goBack} />;
  if (activePage === 'page12') return <LandingPageTwelve onBack={goBack} />;
  if (activePage === 'page13') return <LandingPageThirteen onBack={goBack} />;
  if (activePage === 'page14') return <LandingPageFourteen onBack={goBack} />;
  if (activePage === 'page15') return <LandingPageFifteen onBack={goBack} />;
  if (activePage === 'page16') return <LandingPageSixteen onBack={goBack} />;
  if (activePage === 'page17') return <LandingPageSeventeen onBack={goBack} />;
  if (activePage === 'page18') return <LandingPageEighteen onBack={goBack} />;
  if (activePage === 'page19') return <LandingPageNineteen onBack={goBack} />;
  if (activePage === 'page20') return <LandingPageTwenty onBack={goBack} />;
  if (activePage === 'page21') return <LandingPageTwentyOne onBack={goBack} />;
  if (activePage === 'page22') return <LandingPageTwentyTwo onBack={goBack} />;
  if (activePage === 'page23') return <LandingPageTwentyThree onBack={goBack} />;
  if (activePage === 'page24') return <LandingPageTwentyFour onBack={goBack} />;
  if (activePage === 'page25') return <LandingPageTwentyFive onBack={goBack} />;
  if (activePage === 'page26') return <LandingPageTwentySix onBack={goBack} />;
  if (activePage === 'page27') return <LandingPageTwentySeven onBack={goBack} />;
  if (activePage === 'page28') return <LandingPageTwentyEight onBack={goBack} />;

  const selectedCategory = CATEGORIES.find((c) => c.id === activeCategory);

  if (selectedCategory) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4 px-4 py-10">
        <button
          type="button"
          onClick={() => setActiveCategory(null)}
          className="text-base text-[#555555] hover:underline underline-offset-4 cursor-pointer py-1 px-2 mb-2"
        >
          ← সব ক্যাটাগরি
        </button>
        {selectedCategory.pages.map((page) => (
          <button
            key={page.id}
            type="button"
            onClick={() => openPage(page.id)}
            className="text-xl text-[#111111] hover:underline underline-offset-4 cursor-pointer py-1 px-2 text-center"
          >
            {page.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4 px-4 py-10">
      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => setActiveCategory(category.id)}
          className="text-xl text-[#111111] hover:underline underline-offset-4 cursor-pointer py-1 px-2 text-center"
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
