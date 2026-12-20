"use client";

import { useState } from "react";

export function CpgExperience() {
  const [samples, setSamples] = useState(0);
  const [adds, setAdds] = useState(0);
  const [unlocks, setUnlocks] = useState(0);

  return (
    <div className="rounded-[20px] border border-hairline bg-card p-8 sm:p-10">
      <h2 className="font-serif text-[36px] tracking-tight">Walk the sample into a pass.</h2>
      <p className="mt-3 text-[16px] leading-7 text-muted">
        Hand a can, invite the guest to add the pass, and unlock a store offer while the product is still in their hand.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setSamples((value) => value + 1)}
          className="h-12 rounded-full bg-pine px-5 text-sm font-medium text-chalk"
        >
          Hand a sample
        </button>
        <button
          type="button"
          onClick={() => {
            setAdds((value) => value + 1);
            setUnlocks((value) => value + 1);
          }}
          className="h-12 rounded-full border border-hairline px-5 text-sm"
        >
          Guest adds pass
        </button>
      </div>
      <dl className="mt-8 grid grid-cols-3 gap-3">
        {[
          ["Samples", samples],
          ["Passes", adds],
          ["Offers", unlocks],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-chalk px-4 py-3">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 font-mono text-2xl">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
