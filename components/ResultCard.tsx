import type { EstimateResponse } from "@/lib/type";

interface ResultCardProps {
    result: EstimateResponse | null
}

export default function ResultCard({ result}: ResultCardProps) {
    return (
        <div className="mt-6 p-5 rounded-2xl bg-blue-50 border border-blue-100 text-left">
            <p className="mb-3 font-semibold text-slate-800">Estimated fee</p> 

            {
                result ? (
                    <div className="grid gap-3">
                        <div>
                            <span className="block text-xs uppercase tracking-wider text-slate-500">
                                Total fee
                            </span>
                            <span className="text-base font-semibold text-slate-800">
                                {result.totalFeeTrx} TRX
                            </span>
                        </div>

                        <div>
                            <span className="block text-xs uppercase tracking-wider text-slate-500">
                                Bandwidth used
                            </span>
                            <span className="text-base font-semibold text-slate-800">
                                {result.bandwidth?.usedBytes} bytes
                            </span>
                        </div>

                        <div>
                            <span className="block text-xs uppercase tracking-wider text-slate-500">
                                Burned sun
                            </span>
                            <span className="text-base font-semibold text-slate-800">
                                {result.bandwidth?.burnSun} sun
                            </span>
                        </div>
                    </div>
                ) : (
                    <p className="text-slate-600">
                        Enter a sample transfer to preview the calculation layout.
                    </p>
                )
            }
        </div>
        )
}
