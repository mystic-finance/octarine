"use client"
import Link from "next/link"
import { useState } from "react"

const OctarineLogoIcon = ({ color = "#000000", className = "" }: { color?: string; className?: string }) => (
  <svg width="32" height="32" viewBox="-100 -100 200 200" className={className}>
    <g fill={color}>
      <path transform="rotate(0)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
      <path transform="rotate(45)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
      <path transform="rotate(90)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
      <path transform="rotate(135)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
      <path transform="rotate(180)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
      <path transform="rotate(225)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
      <path transform="rotate(270)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
      <path transform="rotate(315)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    </g>
  </svg>
)

const OctarineFullLogo = ({ color = "#000000", className = "" }: { color?: string; className?: string }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <OctarineLogoIcon color={color} />
    <span className="font-bold text-2xl" style={{ color }}>
      Octarine
    </span>
  </div>
)

const ColorSwatch = ({ color, label, hex }: { color: string; label: string; hex: string }) => (
  <button
    onClick={() => navigator.clipboard.writeText(hex)}
    className="flex flex-col items-start gap-2 p-4 rounded-lg border border-gray-200 hover:border-blue-500 transition-colors group cursor-pointer"
  >
    <div className="w-full h-20 rounded" style={{ backgroundColor: color }} />
    <div className="text-left">
      <div className="font-semibold text-sm text-gray-900">{label}</div>
      <div className="text-xs text-gray-500 font-mono">{hex}</div>
      <div className="text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity mt-1">
        Click to copy
      </div>
    </div>
  </button>
)

const CodeBlock = ({ code, label }: { code: string; label: string }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-sm text-gray-900">{label}</h4>
        <button
          onClick={handleCopy}
          className="text-xs px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 transition-colors font-medium"
        >
          {copied ? "Copied!" : "Copy SVG"}
        </button>
      </div>
      <pre className="bg-gray-50 border border-gray-200 rounded-lg p-4 overflow-x-auto text-xs font-mono text-gray-800">
        {code}
      </pre>
    </div>
  )
}

const downloadSVG = (svgCode: string, filename: string) => {
  const blob = new Blob([svgCode], { type: "image/svg+xml" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export default function BrandPage() {
  const logoIconBlackSVG = `<svg width="32" height="32" viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg">
  <g fill="#000000">
    <path transform="rotate(0)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(45)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(90)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(135)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(180)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(225)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(270)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(315)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
  </g>
</svg>`

  const logoIconWhiteSVG = `<svg width="32" height="32" viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg">
  <g fill="#FFFFFF">
    <path transform="rotate(0)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(45)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(90)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(135)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(180)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(225)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(270)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(315)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
  </g>
</svg>`

  const logoIconBlueSVG = `<svg width="32" height="32" viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg">
  <g fill="#4AABFF">
    <path transform="rotate(0)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(45)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(90)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(135)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(180)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(225)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(270)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
    <path transform="rotate(315)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" />
  </g>
</svg>`

  return (
    <div className="min-h-screen bg-white">
      <style jsx global>{`
        @media print {
          body {
            background: white;
          }
          button, a[target="_blank"] {
            display: none !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Header */}
      <header className="border-b border-gray-200 no-print">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <OctarineLogoIcon />
            <span className="font-bold text-xl">Octarine</span>
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Brand Assets</h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Everything you need to represent Octarine consistently across all platforms and materials.
          </p>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg no-print">
            <p className="text-sm text-gray-700">
              <strong>To save as PDF:</strong> Press Ctrl+P (Windows) or Cmd+P (Mac), then select "Save as PDF"
            </p>
          </div>
        </div>

        {/* Logo Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Logo</h2>

          {/* Icon Only */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Icon Only</h3>
            <p className="text-gray-600 mb-6">Best for app icons, favicons, and profile pictures</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-gray-200 rounded-lg p-8 flex flex-col items-center gap-4">
                <OctarineLogoIcon color="#000000" className="w-16 h-16" />
                <div className="text-center">
                  <div className="font-semibold text-sm">Black</div>
                  <div className="text-xs text-gray-500">Light backgrounds</div>
                </div>
              </div>
              <div className="border border-gray-200 rounded-lg p-8 flex flex-col items-center gap-4 bg-gray-900">
                <OctarineLogoIcon color="#FFFFFF" className="w-16 h-16" />
                <div className="text-center">
                  <div className="font-semibold text-sm text-white">White</div>
                  <div className="text-xs text-gray-400">Dark backgrounds</div>
                </div>
              </div>
              <div className="border border-gray-200 rounded-lg p-8 flex flex-col items-center gap-4 bg-gray-100">
                <OctarineLogoIcon color="#4AABFF" className="w-16 h-16" />
                <div className="text-center">
                  <div className="font-semibold text-sm">Blue</div>
                  <div className="text-xs text-gray-500">Colored backgrounds</div>
                </div>
              </div>
            </div>
          </div>

          {/* Full Logo */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Full Logo</h3>
            <p className="text-gray-600 mb-6">Best for headers, footers, and presentations</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-gray-200 rounded-lg p-8 flex flex-col items-center gap-4">
                <OctarineFullLogo color="#000000" />
                <div className="text-center">
                  <div className="font-semibold text-sm">Black</div>
                  <div className="text-xs text-gray-500">Light backgrounds</div>
                </div>
              </div>
              <div className="border border-gray-200 rounded-lg p-8 flex flex-col items-center gap-4 bg-gray-900">
                <OctarineFullLogo color="#FFFFFF" />
                <div className="text-center">
                  <div className="font-semibold text-sm text-white">White</div>
                  <div className="text-xs text-gray-400">Dark backgrounds</div>
                </div>
              </div>
              <div className="border border-gray-200 rounded-lg p-8 flex flex-col items-center gap-4 bg-gray-100">
                <OctarineFullLogo color="#4AABFF" />
                <div className="text-center">
                  <div className="font-semibold text-sm">Blue</div>
                  <div className="text-xs text-gray-500">Colored backgrounds</div>
                </div>
              </div>
            </div>
          </div>

          {/* Logo Guidelines */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-3">Usage Guidelines</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Maintain clear space around the logo equal to half the logo height</li>
              <li>• Minimum size: 24px for digital, 0.5 inch for print</li>
              <li>• Do not stretch, rotate, or add effects to the logo</li>
              <li>• Use only approved colors: black, white, or blue (#4AABFF)</li>
            </ul>
          </div>

          {/* SVG Code section for copying */}
          <div className="mb-12 bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">SVG Code</h3>
            <p className="text-gray-600 mb-6">Copy and paste these SVG codes directly into your projects</p>

            <CodeBlock code={logoIconBlackSVG} label="Icon Only - Black" />
            <CodeBlock code={logoIconWhiteSVG} label="Icon Only - White" />
            <CodeBlock code={logoIconBlueSVG} label="Icon Only - Blue" />
          </div>
        </section>

        {/* Colors Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Colors</h2>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Brand Gradient</h3>
            <div
              className="h-32 rounded-lg mb-4"
              style={{
                background: "linear-gradient(to right, #4AABFF, #6BBFFF, #B8DEFF)",
              }}
            />
            <p className="text-sm text-gray-600 mb-6">
              The Octarine gradient represents growth and accessibility in DeFi
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ColorSwatch color="#4AABFF" label="Primary" hex="#4AABFF" />
              <ColorSwatch color="#6BBFFF" label="Mid" hex="#6BBFFF" />
              <ColorSwatch color="#B8DEFF" label="Light" hex="#B8DEFF" />
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Interactive Colors</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ColorSwatch color="#2973FF" label="Interactive" hex="#2973FF" />
              <ColorSwatch color="#5792FF" label="Accent" hex="#5792FF" />
              <ColorSwatch color="#6366F1" label="Indigo" hex="#6366F1" />
              <ColorSwatch color="#A855F7" label="Purple" hex="#A855F7" />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Neutral Palette</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ColorSwatch color="#1E293B" label="Text Primary" hex="#1E293B" />
              <ColorSwatch color="#64748B" label="Text Secondary" hex="#64748B" />
              <ColorSwatch color="#F8FAFC" label="Background" hex="#F8FAFC" />
              <ColorSwatch color="#E2E8F0" label="Border" hex="#E2E8F0" />
            </div>
          </div>
        </section>

        {/* Typography Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Typography</h2>

          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <div className="text-5xl font-bold text-gray-900 mb-2">Large Heading</div>
              <div className="text-sm text-gray-500">IBM Plex Sans Bold • 48px</div>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <div className="text-4xl font-bold text-gray-900 mb-2">Heading 1</div>
              <div className="text-sm text-gray-500">IBM Plex Sans Bold • 36px</div>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <div className="text-2xl font-semibold text-gray-900 mb-2">Heading 2</div>
              <div className="text-sm text-gray-500">IBM Plex Sans Semibold • 24px</div>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <div className="text-lg text-gray-900 mb-2">
                Body text provides clear, readable information for all users. We use IBM Plex Sans for excellent
                legibility across all devices.
              </div>
              <div className="text-sm text-gray-500">IBM Plex Sans Regular • 16px</div>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <div className="text-sm font-mono text-gray-900 mb-2">0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb</div>
              <div className="text-sm text-gray-500">Geist Mono Regular • 14px</div>
            </div>
          </div>
        </section>

        {/* Buttons Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Buttons</h2>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <button className="px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-[#2973FF] to-[#2563EB] hover:opacity-90 transition-opacity">
                Primary Button
              </button>
              <div className="text-sm text-gray-600">Main actions like "Start Trading"</div>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-6 py-3 rounded-lg font-semibold text-[#2973FF] bg-white border border-[#2973FF] hover:bg-gray-50 transition-colors">
                Secondary Button
              </button>
              <div className="text-sm text-gray-600">Secondary actions like "Learn More"</div>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 rounded-lg font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Ghost Button
              </button>
              <div className="text-sm text-gray-600">Subtle actions and navigation</div>
            </div>
          </div>
        </section>

        {/* Downloads Section */}
        <section className="mb-20 no-print">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Downloads</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => {
                downloadSVG(logoIconBlackSVG, "octarine-logo-black.svg")
                downloadSVG(logoIconWhiteSVG, "octarine-logo-white.svg")
                downloadSVG(logoIconBlueSVG, "octarine-logo-blue.svg")
              }}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors group cursor-pointer"
            >
              <div>
                <div className="font-semibold text-gray-900">Logo Pack</div>
                <div className="text-sm text-gray-500">All logo variations (SVG)</div>
              </div>
              <svg
                className="w-5 h-5 text-gray-400 group-hover:text-blue-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-12 border-t border-gray-200 no-print">
          <div className="text-sm text-gray-500">
            <p className="mb-2">Questions about brand usage? Contact us at brand@octarine.finance</p>
            <p>© 2025 Octarine Finance. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
