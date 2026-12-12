import type { EstimateResponse } from "@/lib/type";
import { buildFeeLines } from "@/lib/fee";

interface ResultCardProps {
    result: EstimateResponse | null
}

export default function ResultCard({ result }: ResultCardProps) {
    return (
        <div className="mt-6 p-5 rounded-2xl bg-blue-50 border border-blue-100 text-left">
            <p className="mb-3 font-semibold text-slate-800">Estimated fee</p>

            {
                result ? (
                    <div className="grid gap-3">
                        {buildFeeLines(result).map((line) => (
                            <div key={line.label}>
                                <span className="block text-xs uppercase tracking-wider text-slate-500">
                                    {line.label}
                                </span>
                                <span className="text-base font-semibold text-slate-800">
                                    {line.value}
                                </span>
                                {line.note ? (
                                    <span className="block text-xs text-slate-500">{line.note}</span>
                                ) : null}
                            </div>
                        ))}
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
