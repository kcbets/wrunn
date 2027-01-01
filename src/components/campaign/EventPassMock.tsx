import { PassQr } from "@/components/PassQr";

export function EventPassMock() {
  return (
    <div className="mx-auto w-[min(100%,268px)]" aria-label="iPhone showing a branded Apple Wallet pass">
      <div className="rounded-[40px] bg-[linear-gradient(160deg,#3a3733_0%,#1a1816_42%,#2c2926_100%)] p-[8px] shadow-[0_28px_56px_-30px_rgba(10,38,29,0.6)]">
        <div className="relative overflow-hidden rounded-[33px] bg-[#f3efe8] px-3.5 pb-5 pt-9">
          <div className="absolute left-1/2 top-2.5 h-[20px] w-[78px] -translate-x-1/2 rounded-full bg-black" />
          <div className="mb-3 flex items-center justify-between px-1 text-[11px] font-semibold text-ink/70">
            <span>9:41</span>
            <span>Wallet</span>
          </div>
          <article className="overflow-hidden rounded-[16px] bg-pine text-chalk shadow-[0_14px_28px_-18px_rgba(10,38,29,0.85)]">
            <div className="flex items-center justify-between px-3.5 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-chalk text-[11px] font-bold text-pine">
                  R
                </span>
                <span className="text-[13px] font-semibold tracking-tight">Riverside Sessions</span>
              </div>
              <span className="text-[9px] font-semibold tracking-[0.1em] text-mint">EVENT</span>
            </div>
            <div className="relative h-[84px] bg-[linear-gradient(135deg,#1d6a4f_0%,#0f3d2e_52%,#6fd08c_150%)]">
              <span className="absolute bottom-2.5 left-3.5 rounded-full bg-[rgba(10,38,29,0.55)] px-2 py-0.5 text-[10px] font-semibold text-chalk">
                Booth pass
              </span>
            </div>
            <div className="px-3.5 py-3.5">
              <p className="text-[9px] font-semibold tracking-[0.1em] text-chalk/60">SATURDAY</p>
              <p className="mt-1 text-[20px] font-semibold leading-none tracking-tight">Riverside Sessions</p>
              <div className="mt-3.5 flex justify-between text-[12px]">
                <div>
                  <p className="text-[8px] font-semibold tracking-[0.1em] text-chalk/55">GUEST</p>
                  <p className="mt-0.5 font-medium">Alex Chen</p>
                </div>
                <div className="text-right">
                  <p className="text-[8px] font-semibold tracking-[0.1em] text-chalk/55">GATE</p>
                  <p className="mt-0.5 font-medium">A</p>
                </div>
              </div>
              <div className="mx-auto mt-3.5 flex h-[92px] w-[92px] items-center justify-center rounded-[10px] bg-white p-1.5">
                <PassQr value="https://wrunn.com/events" size={78} />
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
