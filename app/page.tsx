import FeeCalculatorForm from '@/components/FeeCalculatorFrom'
import CopyButton from '@/components/CopyButton'
import Image from 'next/image'

const walletAddress = 'TGrzqMjhZH85X8q3EkUfFdXUB3zSW8oDH7'

const leadText =
  'CryptoFeeCalc is a service for estimating real crypto transfer fees. We are building precise'
  + ' on-chain calculators that show the net amount after fees. The first release focuses on TRON,'
  + ' with BTC, ETH, and other networks next.'

export default function Home() {
  return (
    <main className="page">
      <div className="frame">
        <header className="hero">
          <p className="brand">CryptoFeeCalc</p>
          <h1>Crypto Fee Calculator &mdash; coming soon</h1>
          <p className="lead">{leadText}</p>
          <div className="social">
            <a
              className="x-link"
              href="https://x.com/cryptofeecalc"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow updates on X
            </a>
          </div>
        </header>

        <FeeCalculatorForm />

        <section className="support" aria-labelledby="support-title">
          <div className="support-wrapper">
            <div className="support-content">
              <h2 id="support-title">Support the project</h2>
              <p className="support-text">
                Support helps accelerate development and launch of the calculator.
              </p>
              <div className="donation">
                <span className="label"><strong>USDT (TRC-20)</strong> donation address:</span>
                <div className="address-row">
                  <code className="address">{walletAddress}</code>
                  <CopyButton text={walletAddress} label="Copy address" />
                </div>
              </div>
            </div>
            <Image
              src="/qr-code-walet.jpeg"
              alt="Donation wallet QR code"
              width={180}
              height={180}
              className="qr-code"
            />
          </div>
        </section>
      </div>
    </main>
  )
}
