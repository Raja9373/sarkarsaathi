import React, { useMemo, useState } from 'react';
import { Calculator, ShieldCheck, Info } from 'lucide-react';

const PORD_ANNUAL_RATE = 6.7;

export function calculatePostOfficeRdMaturity(
  monthlyDeposit: number,
  tenureYears: number,
  annualRatePercent: number = PORD_ANNUAL_RATE
): {
  totalDeposited: number;
  interestEarned: number;
  maturityValue: number;
  maxLoanAfter1Year: number;
  prematureValueAt3Years: number;
} {
  const safeMonthly = Math.max(100, Math.min(500000, Number(monthlyDeposit) || 100));
  const quarters = tenureYears * 4;
  const quarterlyRate = annualRatePercent / 100 / 4;

  // Standard India Post RD Gazette formula per ₹10 denomination, rounded to 2 decimals:
  // M_10 = 10 * ((1 + i)^n - 1) / (1 - (1 + i)^(-1/3)) -> ₹713.66 at 6.7% for 5 years
  const perTenRaw =
    10 *
    ((Math.pow(1 + quarterlyRate, quarters) - 1) /
      (1 - Math.pow(1 + quarterlyRate, -1 / 3)));
  const perTenRounded = Math.round(perTenRaw * 100) / 100;

  const maturityValue = Math.round((safeMonthly / 10) * perTenRounded);
  const totalDeposited = safeMonthly * tenureYears * 12;
  const interestEarned = Math.max(0, maturityValue - totalDeposited);

  // Loan up to 50% of credit balance after 12 consecutive monthly deposits
  const oneYearBalance = Math.round(
    safeMonthly *
      ((Math.pow(1 + quarterlyRate, 4) - 1) /
        (1 - Math.pow(1 + quarterlyRate, -1 / 3)))
  );
  const maxLoanAfter1Year = Math.round(oneYearBalance * 0.5);

  // Premature closure after 3 years earns Post Office Savings Account rate (4.0% p.a.)
  const savingsQuarterlyRate = 0.04 / 4;
  const prematureValueAt3Years = Math.round(
    safeMonthly *
      ((Math.pow(1 + savingsQuarterlyRate, 12) - 1) /
        (1 - Math.pow(1 + savingsQuarterlyRate, -1 / 3)))
  );

  return {
    totalDeposited,
    interestEarned,
    maturityValue,
    maxLoanAfter1Year,
    prematureValueAt3Years,
  };
}

export const PostOfficeRdCalculator: React.FC = () => {
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(5000);
  const [tenureYears, setTenureYears] = useState<5 | 10>(5);
  const [annualRate, setAnnualRate] = useState<number>(PORD_ANNUAL_RATE);

  const result = useMemo(
    () => calculatePostOfficeRdMaturity(monthlyDeposit, tenureYears, annualRate),
    [monthlyDeposit, tenureYears, annualRate]
  );

  const presets = [500, 1000, 2500, 5000, 10000, 25000, 50000, 100000];

  const handleInputChange = (val: string) => {
    const num = Number(val.replace(/[^0-9]/g, ''));
    if (Number.isNaN(num)) {
      setMonthlyDeposit(100);
      return;
    }
    setMonthlyDeposit(Math.min(500000, Math.max(0, num)));
  };

  const handleRateChange = (val: string) => {
    const parsed = Number(val);
    if (Number.isNaN(parsed)) return;
    setAnnualRate(Math.min(15, Math.max(1, parsed)));
  };

  return (
    <section
      aria-label="Post Office Recurring Deposit Maturity Calculator"
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-xs space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-start space-x-3">
          <div className="p-2.5 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-700 shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Post Office RD (PORD) Maturity Calculator — 2026 Rate (6.7% p.a.)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Ministry of Finance notified 6.7% p.a. compounded quarterly · Monthly deposit ₹100 to ₹5,00,000
            </p>
          </div>
        </div>

        <div className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>India Post Quarterly Compounding Formula</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Controls */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label htmlFor="pord-monthly-input" className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Monthly RD Installment (₹100 – ₹5,00,000)
              </label>
              <div className="relative w-40">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">₹</span>
                <input
                  id="pord-monthly-input"
                  type="number"
                  min={100}
                  max={500000}
                  step={100}
                  value={monthlyDeposit}
                  onChange={(e) => handleInputChange(e.target.value)}
                  className="w-full pl-7 pr-3 py-1.5 text-right text-sm font-bold text-slate-900 tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-600"
                />
              </div>
            </div>

            <input
              aria-label="Monthly RD deposit slider"
              type="range"
              min={100}
              max={100000}
              step={100}
              value={Math.min(100000, Math.max(100, monthlyDeposit))}
              onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[11px] text-slate-500 font-medium mt-1 tabular-nums">
              <span>₹100 min</span>
              <span>₹50,000</span>
              <span>₹1,00,000+ (type up to ₹5,00,000)</span>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {presets.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setMonthlyDeposit(amt)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold tabular-nums border transition cursor-pointer ${
                    monthlyDeposit === amt
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-400'
                  }`}
                >
                  ₹{amt.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-2">
                Tenure Horizon
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTenureYears(5)}
                  className={`py-2 px-3 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    tenureYears === 5
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  5 Years (60 Mos)
                </button>
                <button
                  type="button"
                  onClick={() => setTenureYears(10)}
                  className={`py-2 px-3 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    tenureYears === 10
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  10 Yrs (Extended)
                </button>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="pord-rate-input" className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Interest Rate (% p.a.)
                </label>
                {annualRate !== PORD_ANNUAL_RATE && (
                  <button
                    type="button"
                    onClick={() => setAnnualRate(PORD_ANNUAL_RATE)}
                    className="text-[10px] font-bold text-indigo-700 hover:underline cursor-pointer"
                  >
                    Reset 6.7% (2026)
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="pord-rate-input"
                  type="number"
                  min={1}
                  max={15}
                  step={0.1}
                  value={annualRate}
                  onChange={(e) => handleRateChange(e.target.value)}
                  className="w-24 px-2.5 py-1 text-base font-extrabold text-emerald-700 tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-600"
                />
                <span className="text-[11px] text-slate-500">
                  Compounded Quarterly · Official 2026: <strong>6.7%</strong>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results Card */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Estimated {tenureYears}-Year PORD Maturity Projection
          </div>

          <div>
            <div className="text-xs text-slate-300 mb-1">Maturity Value ({tenureYears * 12} Monthly Deposits)</div>
            <div className="text-3xl sm:text-4xl font-black text-emerald-400 tabular-nums">
              ₹{result.maturityValue.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-700/80 text-xs">
            <div>
              <span className="text-slate-400 block mb-0.5">Total Principal Deposited</span>
              <strong className="text-sm sm:text-base font-bold text-white tabular-nums">
                ₹{result.totalDeposited.toLocaleString('en-IN')}
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Total Interest Earned</span>
              <strong className="text-sm sm:text-base font-bold text-emerald-300 tabular-nums">
                +₹{result.interestEarned.toLocaleString('en-IN')}
              </strong>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-700/80 space-y-2 text-xs text-slate-300">
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Max Loan After 12 Deposits (50%):</span>
              <strong className="text-white tabular-nums">₹{result.maxLoanAfter1Year.toLocaleString('en-IN')}</strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">3-Yr Premature Closure (4% PO SB):</span>
              <strong className="text-amber-300 tabular-nums">₹{result.prematureValueAt3Years.toLocaleString('en-IN')}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Statutory Loan & Premature Closure Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700 pt-2">
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span>Loan Against PORD Facility (Up to 50%)</span>
          </div>
          <p className="leading-relaxed">
            Available after completing <strong>12 consecutive monthly deposits (1 year)</strong> without default. You can borrow up to <strong>50% of the standing balance</strong> at RD interest + 2% (<strong>8.7% p.a.</strong>) and repay in lump sum or installments before maturity.
          </p>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Premature Closure Rule (After 3 Years)</span>
          </div>
          <p className="leading-relaxed">
            Premature closure of a Post Office RD is allowed only after <strong>3 years from opening</strong>. On premature exit, Post Office Savings Account interest (<strong>4.0% p.a.</strong>) applies instead of 6.7%. Advance 6-month or 12-month deposits also earn statutory rebate.
          </p>
        </div>
      </div>
    </section>
  );
};
