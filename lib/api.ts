import type { EstimateRequest, EstimateResponse }  from "./type";
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || '';

export async function estimateFee(
    data: EstimateRequest
): Promise<EstimateResponse> {
    if (!API_BASE) {
        throw new Error('API_BASE is not cofigured')
    }

    const response = await fetch(
        `${API_BASE}/api/estimate`, 
        {
            method: 'POST',
            headers: {'Content-Type':'application/json',},
            body: JSON.stringify(data),
        }
    )

    if (!response.ok) {
        throw new Error('Failed to estimate fee')
    }
    return response.json()
}