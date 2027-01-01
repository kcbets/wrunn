import type { ReactNode } from "react";

export function PhoneFrame({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <div
      className="relative mx-auto w-[min(100%,372px)]"
      aria-label={label}
    >
      <div className="relative rounded-[62px] bg-[linear-gradient(145deg,#5a554f_0%,#2a2724_14%,#1a1816_40%,#3b3733_70%,#1f1d1b_88%,#5c5751_100%)] p-1 shadow-[0_30px_60px_-24px_rgba(10,38,29,0.42),0_60px_120px_-40px_rgba(10,38,29,0.28)]">
        <span className="absolute -left-[3px] top-[150px] h-[30px] w-[3px] rounded-sm bg-[#2b2825]" />
        <span className="absolute -left-[3px] top-[204px] h-14 w-[3px] rounded-sm bg-[#2b2825]" />
        <span className="absolute -left-[3px] top-[274px] h-14 w-[3px] rounded-sm bg-[#2b2825]" />
        <span className="absolute -right-[3px] top-[222px] h-[92px] w-[3px] rounded-sm bg-[#2b2825]" />
        <div className="relative overflow-hidden rounded-[58px] bg-[#efebe4] shadow-[inset_0_0_0_9px_#050505]">
          <div className="absolute left-1/2 top-5 z-20 h-[31px] w-[108px] -translate-x-1/2 rounded-full bg-black" />
          <div className="absolute inset-x-0 top-0 z-10 flex h-[62px] items-center justify-between px-8 pt-1 text-[16px] font-semibold text-ink">
            <span>9:41</span>
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <svg width="18" height="12" viewBox="0 0 18 12">
                <rect x="0" y="8" width="3" height="4" rx="0.8" fill="currentColor" />
                <rect x="4.6" y="5.6" width="3" height="6.4" rx="0.8" fill="currentColor" />
                <rect x="9.2" y="3" width="3" height="9" rx="0.8" fill="currentColor" />
                <rect x="13.8" y="0.5" width="3" height="11.5" rx="0.8" fill="currentColor" />
              </svg>
              <svg width="26" height="12.5" viewBox="0 0 26 12.5">
                <rect x="0.5" y="0.5" width="22" height="11.5" rx="3.2" fill="none" stroke="currentColor" strokeOpacity="0.38" />
                <rect x="2" y="2" width="19" height="8.5" rx="2" fill="currentColor" />
              </svg>
            </span>
          </div>
          <div className="min-h-[760px] px-4 pb-8 pt-[72px]">{children}</div>
        </div>
      </div>
    </div>
  );
}
