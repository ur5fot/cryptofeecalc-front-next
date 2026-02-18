'use client'

import {useState} from 'react'

interface CopyButtonProps {
    text: string
    label?: string
}

export default function CopyButton({text, label = 'Copy'}: CopyButtonProps) {
    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        try {
            if (navigator?.clipboard?.writeText) {
                await navigator.clipboard.writeText(text)
            } else {
                // Fallback for older browsers
                const textarea = document.createElement('textarea')
                textarea.value = text
                textarea.style.position = 'absolute'
                textarea.style.left = '-9999px'
                document.body.appendChild(textarea)
                textarea.select()
                document.execCommand('copy')
                document.body.removeChild(textarea)
            }

            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (error) {
            console.error('Failed to copy text: ', error)
        }
    }

    return (
        <button
            type="button"
            onClick={handleCopy}
            className="rounded-full px-5 py-2.5 font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:shadow-none">
                {copied ? 'Copied!' : label}
            </button>
    )
}