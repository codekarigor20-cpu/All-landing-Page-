import { CheckCircle2 } from 'lucide-react';
import { HoneyImage } from './HoneyImage';
import OrderFormOne from './OrderFormOne';

interface LandingPageOneProps {
  onBack: () => void;
}

const HONEY_HERO_IMAGE = '/src/assets/images/kalojira_honey_jars_1798420579624.jpg';

const BENEFITS = [
  'কালোজিরা মধু সুস্বাদু এবং মহৌষধ! শুধুই একাকী বা চা কিংবা গরম পানিতে মিশিয়ে পান করতে পারেন। কুরআন পাকে আল্লাহ তাআলা বলেনঃ তার (মৌমাছির) পেট থেকে বিভিন্ন রঙের পানীয় নির্গত হয়; তাতে মানুষের জন্য রয়েছে আরোগ্য (সূরা নাহল, আয়াত -৬৯)',
  'হজম সহায়কঃ কালোজিরা ফুলের মধুতে যে শর্করা থাকে, তা সহজেই হজম হয়। কারণ, এতে যে ডেক্সট্রিন থাকে, তা সরাসরি রক্তে প্রবেশ করে এবং তাৎক্ষণিকভাবে ক্রিয়া করে।',
  'শরীরে পুষ্টি যোগায়ঃ কালোজিরা ফুলের মধুতে ভিটামিন, খনিজ, এনজাইম এবং অ্যান্টিঅক্সিডেন্ট রয়েছে, যা সামগ্রিক স্বাস্থ্য এবং সুস্থতার জন্য উপকারী।',
  'যৌন দুর্বলতা ও ক্লান্তি দূরঃ যাঁদের যৌন দুর্বলতা রয়েছে, তাঁরা যদি প্রতিদিন কালোজিরা ফুলের মধু ও ছোলা মিশিয়ে খান, তাহলে বেশ উপকার পাবেন।',
  'পাকস্থলীর সুস্থতায়ঃ কালোজিরা ফুলের মধু পাকস্থলীর কাজকে জোরালো করে এবং হজমের গোলযোগ দূর করে। এর ব্যবহার হাইড্রোক্লোরিক অ্যাসিড ক্ষরণ কমিয়ে দেয় বলে অরুচি, বমিভাব, বুকজ্বালা এগুলো দূর করা সম্ভব হয়।',
  'ওজন কমাতেঃ কালোজিরা ফুলের মধুতে নেই কোনো চর্বি। পেট পরিষ্কার করে, চর্বি কমায়, ফলে ওজন কমে।',
  'কাশি এবং গলা ব্যথা প্রশমিত করেঃ এক চা-চামচ কালোজিরা ফুলের মধু কাশি প্রশমিত করতে এবং গলা ব্যথা উপশম করতে সাহায্য করে।',
  'রোগ প্রতিরোধ ও জ্বর উপশমেঃ নিয়মিত কালোজিরা ফুলের মধু সেবনে শরীরের রোগ প্রতিরোধ ক্ষমতা বাড়ে এবং ঠান্ডা-জ্বর দূর করতে সহায়তা করে।',
];

function OrderCtaButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="font-headline bg-[#ffc400] hover:bg-[#eab308] active:scale-[0.98] text-[#1a1a1a] font-bold text-base sm:text-[17px] px-10 py-3 rounded-none shadow-xs transition-all cursor-pointer whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#374144]"
    >
      অর্ডার করতে চাই
    </button>
  );
}

export default function LandingPageOne({ onBack }: LandingPageOneProps) {
  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-[#1f2426] flex flex-col">
      {/* Top Minimal Centered Logo with quiet back link */}
      <header className="w-full pt-5 pb-3 text-center relative px-4">
        <button
          type="button"
          onClick={onBack}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-[#666] hover:text-[#111] transition-colors cursor-pointer py-2 px-1"
          aria-label="Back to landing page list"
        >
          ←
        </button>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-logo text-2xl sm:text-[26px] font-bold tracking-tight text-[#111111] whitespace-nowrap inline-block"
        >
          Logo.
        </a>
      </header>

      <main className="flex-1 w-full">
        {/* Hero Headline Block */}
        <section className="max-w-[820px] mx-auto px-4 pt-4 pb-6 text-center">
          <h1 className="text-[28px] sm:text-[38px] md:text-[42px] font-semibold text-[#1a1f22] leading-[1.25] tracking-tight text-balance">
            সকল রোগের জন্য শিফা কালোজিরা ফুলের মধু
          </h1>
          <p className="mt-2.5 text-sm sm:text-base font-medium text-[#2c3336]">
            মধু হল পবিত্র ও প্রাকৃতিক খাবার এবং কুরআনে বর্ণিত শিফা।
          </p>
          <p className="mt-3 text-[30px] sm:text-[38px] font-bold text-[#dc2626] leading-tight">
            কালোজিরা মধু
          </p>
          <div className="mt-4">
            <OrderCtaButton onClick={scrollToOrderForm} />
          </div>
        </section>

        {/* First Product Image */}
        <section className="max-w-[820px] mx-auto px-4 pb-5">
          <div className="rounded-md overflow-hidden shadow-[0_6px_22px_rgba(0,0,0,0.16)] bg-white">
            <HoneyImage
              src={HONEY_HERO_IMAGE}
              alt="১০০% খাঁটি কালোজিরা ফুলের মধুর কাঁচের বয়াম ও কাঠের মধু চামচ"
              className="w-full aspect-[4/3] object-cover block"
            />
          </div>
        </section>

        {/* First Description & CTA */}
        <section className="max-w-[820px] mx-auto px-4 pt-2 pb-9 text-center">
          <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#22282a] max-w-[760px] mx-auto">
            প্রতিদিন ১ চা-চামচ কালোজিরা মধু ভোরবেলা পান করলে কোষ্ঠকাঠিন্য এবং অম্লত্ব
            দূর হয়। রক্তশূন্যতা: কালোজিরা মধু রক্তে হিমোগ্লোবিন গঠনে সহায়তা করে বলে
            এটি রক্তশূন্যতায় বেশ ফলদায়ক। কারণ, এতে থাকে খুব বেশি পরিমাণে কপার, লৌহ ও
            ম্যাগনেসিয়াম। ফুসফুসের যাবতীয় রোগ ও শ্বাসকষ্ট নিরাময়ে: ফুসফুসের যাবতীয়
            রোগে কালোজিরা মধু উপকারী।
          </p>
          <div className="mt-6">
            <OrderCtaButton onClick={scrollToOrderForm} />
          </div>
        </section>

        {/* Full-Width Charcoal Info Strip */}
        <section className="w-full bg-[#374144] text-white py-6 sm:py-8 px-4">
          <p className="max-w-[860px] mx-auto text-center text-[14px] sm:text-[16px] leading-[1.75] font-medium">
            কালোজিরা মধুর বৈশিষ্ট্যঃ কালোজিরা ফুলের মধু দেখতে গাঢ় কালচে রঙের হয়ে
            থাকে, এটি খেজুর গুড়ের মত স্বাদ হয়ে থাকে। ঘন অবস্থায় কালোজিরা ফুলের মধুর
            উপরি অংশে ফেনা দেখা দিতে পারে। এর উপাদানে প্রায় ৪৫টি খাদ্য উপাদান থাকে। এতে
            থাকে ২৫ থেকে ৩৭ শতাংশ গ্লুকোজ, ৩৪ থেকে ৪৩ শতাংশ ফ্রুক্টোজ, ০.৫ থেকে ৩.০
            শতাংশ সুক্রোজ এবং ৫ থেকে ১২ শতাংশ মাল্টোজ। এতে চর্বি ও প্রোটিন নেই।
          </p>
        </section>

        {/* Second Product Image & CTA */}
        <section className="max-w-[820px] mx-auto px-4 pt-9 pb-9 text-center">
          <div className="rounded-md overflow-hidden shadow-[0_6px_22px_rgba(0,0,0,0.16)] bg-white">
            <HoneyImage
              src={HONEY_HERO_IMAGE}
              alt="খাঁটি কালোজিরা ফুলের মধু - ঘন প্রাকৃতিক রঙ ও স্বাদ"
              className="w-full aspect-[4/3] object-cover block"
            />
          </div>
          <div className="mt-7">
            <OrderCtaButton onClick={scrollToOrderForm} />
          </div>
        </section>

        {/* Full-Width Charcoal Benefits Header Banner */}
        <section className="w-full bg-[#374144] text-white py-4 sm:py-5 px-4 text-center">
          <h2 className="text-2xl sm:text-[32px] font-bold leading-snug tracking-tight">
            কালোজিরা মধু খাওয়ার উপকারিতা
          </h2>
        </section>

        {/* Benefits Checklist */}
        <section className="max-w-[820px] mx-auto px-4 py-6 sm:py-8">
          <ul className="divide-y divide-black/10">
            {BENEFITS.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 py-3.5 text-[14.5px] sm:text-[16px] leading-[1.65] text-[#22282a]"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#29a3e3] shrink-0 mt-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Order Form 1 (color-matched) */}
        <OrderFormOne
          productName="কালোজিরা ফুলের মধু"
          productPrice={960}
          productImage={HONEY_HERO_IMAGE}
        />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="w-full bg-[#374144] text-gray-200 text-center py-5 px-4 text-xs sm:text-sm">
        Copyright © 2026 <strong className="text-white font-logo">Logo.</strong> ·
        সর্বস্বত্ব সংরক্ষিত
      </footer>
    </div>
  );
}
