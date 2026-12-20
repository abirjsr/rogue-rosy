import { useEffect, useState } from 'react';
import type { FlavorId } from '../data/catalog';

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onNavigateSection: (sectionId: string) => void;
  onScrollToTop?: () => void;
  onOpenContact: () => void;
  onOpenSocialInfo: (network: string) => void;
  onSelectFlavor: (flavorId: FlavorId) => void;
}

const MENU_ITEMS = [
  { label: 'Products', action: 'Products' },
  { label: 'Subscribe', action: 'Subscribe' },
  { label: 'About Us', action: 'Story' },
  { label: 'Contact', action: 'Contact' },
] as const;

export function Header({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  cartCount,
  onOpenCart,
  onNavigateSection,
  onScrollToTop,
  onOpenContact,
  onOpenSocialInfo,
  onSelectFlavor,
}: HeaderProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMenu();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, onCloseMenu]);

  const handleMenuMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const handleMenuItemClick = (action: string) => {
    onCloseMenu();
    if (action === 'Contact') {
      onOpenContact();
      return;
    }
    requestAnimationFrame(() => {
      onNavigateSection(action);
    });
  };

  return (
    <header id="Top" className="relative z-50">
      {/* Top Bar */}
      <div
        className={`${
          menuOpen ? 'fixed' : 'absolute'
        } top-0 left-0 right-0 z-[70] flex items-center justify-between h-[104px] md:h-[118px] px-4 md:px-6`}
      >
        {/* Left: 3-vertical-bar hamburger -> X button */}
        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={menuOpen}
          aria-controls="fullscreen-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="relative flex items-center justify-center w-12 h-12 bg-transparent border-0 p-0 text-white hover:opacity-80 transition-opacity"
        >
          {menuOpen ? (
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <line x1="4" y1="4" x2="22" y2="22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="22" y1="4" x2="4" y2="22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="30" viewBox="0 0 22 30" fill="none" aria-hidden="true">
              <line x1="4" y1="6" x2="4" y2="24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="11" y1="2" x2="11" y2="28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="18" y1="6" x2="18" y2="24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>

        {/* Center: Rogue & Rosy stacked wordmark */}
        <a
          href="#Top"
          onClick={(e) => {
            e.preventDefault();
            onCloseMenu();
            if (onScrollToTop) {
              onScrollToTop();
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-label="Rogue & Rosy home"
          className="flex items-center justify-center w-[88px] h-[88px] md:w-[100px] md:h-[100px] shrink-0"
        >
          <img
            src="/assets/brand-logo.png"
            alt="Rogue & Rosy"
            className="w-full h-full object-contain rogue-logo-white"
          />
        </a>

        {/* Right: Shopping cart button */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={cartCount > 0 ? `Open shopping cart, ${cartCount} items` : 'Open shopping cart'}
          className="relative flex items-center justify-center w-12 h-12 bg-transparent border-0 p-0 hover:opacity-80 transition-opacity"
        >
          <img
            src="/assets/cart-icon.png"
            alt=""
            aria-hidden="true"
            className="w-[32px] h-[28px] md:w-[35px] md:h-[30px] object-contain"
          />
          {cartCount > 0 && (
            <span
              data-testid="cart-count"
              className="absolute top-1.5 right-0.5 min-w-[20px] h-[20px] px-1 rounded-full bg-[#ecff00] text-[#e01a1a] font-cool text-[12px] font-bold leading-[20px] text-center tabular-nums"
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Fullscreen Navigation Overlay */}
      <nav
        id="fullscreen-navigation"
        aria-label="Primary navigation"
        aria-hidden={!menuOpen}
        onMouseMove={handleMenuMouseMove}
        className={`fixed inset-0 z-[60] flex flex-col justify-between overflow-hidden transition-[opacity,visibility] duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'
        }`}
      >
        {/* Curtain background */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-[#e01a1a] origin-top transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            menuOpen ? 'scale-y-100' : 'scale-y-0'
          }`}
        />

        {/* Floating decorative + clickable tilted jars (desktop/tablet) */}
        <div className="hidden md:block absolute inset-y-0 right-0 w-[60%] pointer-events-none">
          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              onCloseMenu();
              onSelectFlavor('blood-orange');
            }}
            aria-label="Shop Blood Orange & Marmalade Jam"
            className={`${
              menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
            } absolute top-[6%] left-[12%] w-[26vh] h-[30vh] bg-transparent border-0 p-0 transition-transform duration-500 ease-out`}
            style={{
              transform: menuOpen
                ? `translate3d(${pointer.x * -24}px, ${pointer.y * -18}px, 0) rotate(-7deg)`
                : 'translate3d(0, 60px, 0) rotate(-14deg)',
              opacity: menuOpen ? 1 : 0,
            }}
          >
            <img
              src="/assets/menu-jar-orange.png"
              alt="Blood Orange & Marmalade Jam jar"
              className="w-full h-full object-contain hover:scale-105 transition-transform duration-200"
            />
          </button>

          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              onCloseMenu();
              onSelectFlavor('strawberry');
            }}
            aria-label="Shop Strawberry & Lavender Gin Jam"
            className={`${
              menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
            } absolute top-[21%] right-[4%] w-[27vh] h-[31vh] bg-transparent border-0 p-0 transition-transform duration-500 ease-out delay-75`}
            style={{
              transform: menuOpen
                ? `translate3d(${pointer.x * 28}px, ${pointer.y * -22}px, 0) rotate(17deg)`
                : 'translate3d(0, 80px, 0) rotate(24deg)',
              opacity: menuOpen ? 1 : 0,
            }}
          >
            <img
              src="/assets/menu-jar-strawberry.png"
              alt="Strawberry & Lavender Gin Jam jar"
              className="w-full h-full object-contain hover:scale-105 transition-transform duration-200"
            />
          </button>

          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              onCloseMenu();
              onSelectFlavor('blueberry');
            }}
            aria-label="Shop Blueberry & Tequila Jam"
            className={`${
              menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
            } absolute bottom-[14%] left-[21%] w-[26vh] h-[30vh] bg-transparent border-0 p-0 transition-transform duration-500 ease-out delay-100`}
            style={{
              transform: menuOpen
                ? `translate3d(${pointer.x * -16}px, ${pointer.y * 24}px, 0) rotate(-3deg)`
                : 'translate3d(0, 90px, 0) rotate(6deg)',
              opacity: menuOpen ? 1 : 0,
            }}
          >
            <img
              src="/assets/menu-jar-blueberry.png"
              alt="Blueberry & Tequila Jam jar"
              className="w-full h-full object-contain hover:scale-105 transition-transform duration-200"
            />
          </button>
        </div>

        {/* Main Links */}
        <div className="relative z-10 flex flex-col justify-center flex-1 w-full md:w-[50%] px-7 md:pl-[5vw] pt-24 pb-8">
          <ul className="list-none m-0 p-0 flex flex-col gap-1 md:gap-2">
            {MENU_ITEMS.map((item, idx) => (
              <li key={item.label} className="overflow-hidden">
                <button
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => handleMenuItemClick(item.action)}
                  className="menu-nav-link block w-full text-left bg-transparent border-0 p-0 font-display text-[54px] sm:text-[72px] md:text-[10vmin] font-medium leading-[1.12] uppercase text-white"
                  style={{
                    transform: menuOpen ? 'translate3d(0, 0, 0)' : 'translate3d(0, 120%, 0)',
                    transitionDelay: menuOpen ? `${80 + idx * 55}ms` : '0ms',
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom social links */}
        <div className="relative z-10 flex items-center gap-8 px-7 md:px-[5vw] h-[88px]">
          {(['Facebook', 'Instagram', 'Twitter'] as const).map((network) => (
            <button
              key={network}
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => {
                onCloseMenu();
                onOpenSocialInfo(network);
              }}
              className="bg-transparent border-0 p-0 font-cool text-[14px] tracking-[1px] uppercase text-white hover:text-[#ecff00] transition-colors"
            >
              {network}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
