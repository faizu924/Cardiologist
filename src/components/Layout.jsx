import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  Calendar,
  Users,
  FlaskConical,
  Scan,
  ClipboardList,
  Utensils,
  Bell,
  LogOut,
  HeartPulse,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutGrid },
  { to: '/appointments', label: 'Appointments', icon: Calendar },
  { to: '/lab-tests', label: 'Lab Tests', icon: FlaskConical },
  { to: '/imaging', label: 'Imaging', icon: Scan },
  { to: '/follow-ups', label: 'Follow-ups', icon: ClipboardList },
  { to: '/diet-planning', label: 'Diet Planning', icon: Utensils },
];

function BloomLifeLogo() {
  return (
    <svg width="48" height="44" viewBox="0 0 64 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Pink Lotus Petals */}
      <path d="M32 5C27.5 13 27.5 22 32 30C36.5 22 36.5 13 32 5Z" fill="#D9468F" />
      <path d="M21 10C18.5 18 22 26 29 30C27 21 24.5 14 21 10Z" fill="#D9468F" />
      <path d="M43 10C45.5 18 42 26 35 30C37 21 39.5 14 43 10Z" fill="#D9468F" />
      <path d="M12 18C12.5 25 18 30 26 31.5C21.5 25 16.5 20.5 12 18Z" fill="#E05297" />
      <path d="M52 18C51.5 25 46 30 38 31.5C42.5 25 47.5 20.5 52 18Z" fill="#E05297" />

      {/* Left Teal Cradling Hand */}
      <path
        d="M8 24C7.5 34 14 44 26 47.5C28.5 48.2 30.5 50 31.5 52C26 49 20 45 15 39C11 34 9 29 8 24Z"
        fill="#008B8B"
      />
      <path
        d="M12 28C14.5 35 21 40 29 42.5C25 43.5 19.5 42 15.5 37.5C13 34.5 12 31 12 28Z"
        fill="#009E9E"
      />

      {/* Right Teal Cradling Hand */}
      <path
        d="M56 24C56.5 34 50 44 38 47.5C35.5 48.2 33.5 50 32.5 52C38 49 44 45 49 39C53 34 55 29 56 24Z"
        fill="#008B8B"
      />
      <path
        d="M52 28C49.5 35 43 40 35 42.5C39 43.5 44.5 42 48.5 37.5C51 34.5 52 31 52 28Z"
        fill="#009E9E"
      />
    </svg>
  );
}

export default function Layout({ children }) {
  const location = useLocation();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showTopBar, setShowTopBar] = useState(true);
  const [showBottomBar, setShowBottomBar] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 4500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const atBottom =
        window.innerHeight + currentY >= document.documentElement.scrollHeight - 40;

      setIsScrolled(currentY > 24);

      if (currentY <= 20) {
        setShowTopBar(true);
        setShowBottomBar(false);
      } else if (atBottom) {
        setShowTopBar(false);
        setShowBottomBar(true);
      } else if (currentY > lastScrollY.current + 4) {
        // Scrolling down: hide top bar, show bottom bar
        setShowTopBar(false);
        setShowBottomBar(true);
      } else if (currentY < lastScrollY.current - 4) {
        // Scrolling up: show top bar, hide bottom bar
        setShowTopBar(true);
        setShowBottomBar(false);
      }

      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isNavActive = (item) => {
    if (item.to === '/') return location.pathname === '/';
    if (item.matchPrefix && location.pathname.startsWith(item.matchPrefix)) return true;
    return location.pathname.startsWith(item.to);
  };

  return (
    <div className="min-h-screen w-full bg-[#F4F7FA] pb-24">
      {/* Startup Welcome Popup Banner (Image 2) */}
      {showWelcome && (
        <div
          onClick={() => setShowWelcome(false)}
          title="Click to dismiss"
          className="fixed top-2.5 left-1/2 z-50 w-[92%] max-w-[780px] cursor-pointer animate-welcome-in"
        >
          <div
            className="relative overflow-hidden rounded-full px-8 py-3.5 text-center border border-[#7DD3FC] shadow-[0_12px_36px_rgba(14,165,233,0.20)]"
            style={{
              background:
                'linear-gradient(120deg, #D5F0FD 0%, #F4FBFF 52%, #D5F0FD 100%)',
            }}
          >
            <div className="text-[15px] sm:text-[16px] font-bold text-[#1DA1F2]">
              Welcome back, Dr. Smith !
            </div>
            <div className="text-[12.5px] sm:text-[13.5px] font-semibold text-[#29B6F6] mt-0.5">
              Your dashboard is updated with today&apos;s schedule and patient analytics
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-sky-200/50">
              <div className="h-full bg-[#38BDF8] animate-welcome-progress rounded-full" />
            </div>
          </div>
        </div>
      )}

      {/* Top Header - Hides on Scroll Down, Appears on Scroll Up */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 px-4 sm:px-6 lg:px-8 ${
          showTopBar
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        } ${
          isScrolled
            ? 'py-2 bg-[#F4F7FA]/85 backdrop-blur-lg shadow-[0_6px_24px_rgba(15,23,42,0.06)]'
            : 'py-3 bg-[#F4F7FA]/95 backdrop-blur-sm'
        }`}
      >
        <div className="w-full max-w-[1680px] mx-auto flex items-center justify-between gap-3">
          {/* Brand Logo (Image 1 Style) */}
          <NavLink to="/" className="flex items-center gap-2.5 shrink-0 group">
            <BloomLifeLogo />
            <div className="leading-none">
              <div className="flex items-baseline">
                <span className="text-[21px] font-extrabold tracking-tight text-[#008B8B]">
                  Bloom
                </span>
                <span className="text-[21px] font-extrabold tracking-tight text-[#D9468F]">
                  Life
                </span>
              </div>
              <div className="text-[11px] font-bold tracking-[0.26em] text-slate-500 mt-0.5">
                HOSPITAL
              </div>
              <div className="text-[8.5px] font-semibold tracking-[0.18em] text-slate-400 mt-0.5">
                CARDIOLOGY PORTAL
              </div>
            </div>
          </NavLink>

          {/* Top Floating Pill Nav (Hovers smoothly on scroll & mouse hover) */}
          <nav
            className={`hidden lg:flex items-center gap-0.5 xl:gap-1 bg-white/95 backdrop-blur-md rounded-full px-2 py-1.5 border border-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(15,23,42,0.10)] ${
              isScrolled
                ? 'shadow-[0_10px_30px_rgba(15,23,42,0.10)] scale-[1.01]'
                : 'shadow-[0_6px_24px_rgba(15,23,42,0.06)]'
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isNavActive(item);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-1.5 px-3 xl:px-4 py-2 rounded-full text-[12.5px] xl:text-[13px] font-medium whitespace-nowrap transition-all ${
                    active
                      ? 'bg-[#DFF1FD] text-[#0284C7] font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3 relative shrink-0">
            <button
              onClick={() => setShowNotifs((v) => !v)}
              className="relative p-2 rounded-full hover:bg-white transition-colors text-slate-600"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-[#F4F7FA]" />
            </button>

            {showNotifs && (
              <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-slate-800">Cardiac Alerts</span>
                  <span className="text-[11px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full font-semibold">
                    2 Urgent
                  </span>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-100">
                    <div className="font-semibold text-rose-700 flex items-center gap-1.5">
                      <HeartPulse className="w-3.5 h-3.5" />
                      NT-proBNP Critical — Nandhana
                    </div>
                    <p className="text-slate-600 mt-0.5">1,420 pg/mL reported 10 mins ago.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-100">
                    <div className="font-semibold text-amber-700">
                      12-Lead ECG Ready — Robertson
                    </div>
                    <p className="text-slate-600 mt-0.5">ST-T flattening V4-V6 awaiting review.</p>
                  </div>
                </div>
              </div>
            )}

            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=120&h=120&fit=crop&crop=face"
              alt="Dr. Smith"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm"
            />
            <button
              className="p-2 rounded-full hover:bg-white transition-colors text-slate-500 hover:text-rose-500"
              title="Sign out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content - Full Page Fit */}
      <main className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        {children}
      </main>

      {/* Bottom Floating Footer Menu Bar - Appears on Scroll Down / Bottom, Hides on Scroll Up */}
      <div
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[96%] max-w-[960px] transition-all duration-300 ${
          showBottomBar
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-24 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          className={`flex items-center justify-between sm:justify-center gap-1 bg-white/95 backdrop-blur-md rounded-full px-3 py-2 border border-slate-100 overflow-x-auto transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.14)] ${
            isScrolled
              ? 'shadow-[0_12px_36px_rgba(15,23,42,0.13)]'
              : 'shadow-[0_8px_28px_rgba(15,23,42,0.08)]'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-all ${
                  active
                    ? 'bg-[#DFF1FD] text-[#0284C7] font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
