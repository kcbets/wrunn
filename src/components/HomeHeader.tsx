"use client";

export function HomeHeader({ onBook }: { onBook: () => void }) {
  return (
    <header className="home-nav bg-white pt-[env(safe-area-inset-top)]">
      <div className="flex h-[68px] items-center justify-end px-5 sm:h-[84px] sm:px-10 lg:px-16">
        <button
          type="button"
          onClick={onBook}
          className="inline-flex h-[38px] items-center rounded-full bg-pine px-[15px] text-[13.5px] font-semibold text-white sm:h-11 sm:px-5 sm:text-[15px]"
        >
          For brands
        </button>
      </div>
    </header>
  );
}
