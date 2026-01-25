import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Brand Guidelines - Octarine",
  description: "Official Octarine brand guidelines, assets, and design system documentation",
}

export default function BrandGuidelinesPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12 pb-8 border-b-2 border-gray-200">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Octarine Brand Guidelines</h1>
          <p className="text-xl text-gray-600">Complete brand identity, design system, and usage guidelines</p>
          <p className="text-sm text-gray-500 mt-2">Last updated: December 2024</p>
        </div>

        {/* Table of Contents */}
        <nav className="mb-12 bg-gray-50 p-6 rounded-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Table of Contents</h2>
          <ul className="space-y-2 text-gray-700">
            <li>
              <a href="#brand-identity" className="hover:text-blue-600">
                1. Brand Identity
              </a>
            </li>
            <li>
              <a href="#colors" className="hover:text-blue-600">
                2. Color System
              </a>
            </li>
            <li>
              <a href="#typography" className="hover:text-blue-600">
                3. Typography
              </a>
            </li>
            <li>
              <a href="#logo" className="hover:text-blue-600">
                4. Logo Usage
              </a>
            </li>
            <li>
              <a href="#components" className="hover:text-blue-600">
                5. UI Components
              </a>
            </li>
            <li>
              <a href="#spacing" className="hover:text-blue-600">
                6. Spacing System
              </a>
            </li>
            <li>
              <a href="#voice" className="hover:text-blue-600">
                7. Voice & Tone
              </a>
            </li>
            <li>
              <a href="#social" className="hover:text-blue-600">
                8. Social Media
              </a>
            </li>
            <li>
              <a href="#assets" className="hover:text-blue-600">
                9. Asset Library
              </a>
            </li>
          </ul>
        </nav>

        {/* Brand Identity */}
        <section id="brand-identity" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">1. Brand Identity</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              Octarine is a decentralized finance protocol focused on lending and liquidity solutions. Our brand
              represents trust, innovation, and financial empowerment through blockchain technology.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg my-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Mission</h3>
              <p className="text-gray-700">
                To provide secure, efficient, and accessible DeFi lending solutions that empower users worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Color System */}
        <section id="colors" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">2. Color System</h2>

          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Primary Gradient</h3>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div>
              <div className="h-24 rounded-lg" style={{ backgroundColor: "#4AABFF" }}></div>
              <p className="mt-2 font-mono text-sm">#4AABFF</p>
              <p className="text-gray-600 text-sm">Primary Blue</p>
            </div>
            <div>
              <div className="h-24 rounded-lg" style={{ backgroundColor: "#6BBFFF" }}></div>
              <p className="mt-2 font-mono text-sm">#6BBFFF</p>
              <p className="text-gray-600 text-sm">Mid Blue</p>
            </div>
            <div>
              <div className="h-24 rounded-lg" style={{ backgroundColor: "#B8DEFF" }}></div>
              <p className="mt-2 font-mono text-sm">#B8DEFF</p>
              <p className="text-gray-600 text-sm">Light Blue</p>
            </div>
          </div>

          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Design Tokens</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="text-left py-2 font-semibold">Token</th>
                  <th className="text-left py-2 font-semibold">Light Mode</th>
                  <th className="text-left py-2 font-semibold">Usage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-3 font-mono">--primary</td>
                  <td className="py-3 font-mono">#2973ff</td>
                  <td className="py-3">Primary actions, links</td>
                </tr>
                <tr>
                  <td className="py-3 font-mono">--secondary</td>
                  <td className="py-3 font-mono">#e9eaeb</td>
                  <td className="py-3">Secondary backgrounds</td>
                </tr>
                <tr>
                  <td className="py-3 font-mono">--background</td>
                  <td className="py-3 font-mono">#ffffff</td>
                  <td className="py-3">Main background</td>
                </tr>
                <tr>
                  <td className="py-3 font-mono">--foreground</td>
                  <td className="py-3 font-mono">#000000</td>
                  <td className="py-3">Primary text</td>
                </tr>
                <tr>
                  <td className="py-3 font-mono">--accent</td>
                  <td className="py-3 font-mono">#4d8aff</td>
                  <td className="py-3">Accent elements, highlights</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Typography */}
        <section id="typography" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">3. Typography</h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Font Families</h3>
              <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                <div>
                  <p className="font-semibold text-gray-900">Primary: Geist Sans</p>
                  <p className="text-gray-600 text-sm">Used for all body text, headings, and UI elements</p>
                  <p className="mt-2" style={{ fontFamily: "Geist, sans-serif" }}>
                    The quick brown fox jumps over the lazy dog
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Monospace: Geist Mono</p>
                  <p className="text-gray-600 text-sm">Used for code, addresses, and technical data</p>
                  <p className="mt-2 font-mono">0x1234...5678</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Type Scale</h3>
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <p className="text-5xl font-bold">Display / 3xl</p>
                  <p className="text-sm text-gray-600 mt-1">text-5xl font-bold (48px)</p>
                </div>
                <div className="border-b pb-4">
                  <p className="text-4xl font-bold">Heading 1 / 2xl</p>
                  <p className="text-sm text-gray-600 mt-1">text-4xl font-bold (36px)</p>
                </div>
                <div className="border-b pb-4">
                  <p className="text-3xl font-semibold">Heading 2 / xl</p>
                  <p className="text-sm text-gray-600 mt-1">text-3xl font-semibold (30px)</p>
                </div>
                <div className="border-b pb-4">
                  <p className="text-2xl font-semibold">Heading 3 / lg</p>
                  <p className="text-sm text-gray-600 mt-1">text-2xl font-semibold (24px)</p>
                </div>
                <div className="border-b pb-4">
                  <p className="text-lg">Body Large</p>
                  <p className="text-sm text-gray-600 mt-1">text-lg (18px)</p>
                </div>
                <div>
                  <p className="text-base">Body / Base</p>
                  <p className="text-sm text-gray-600 mt-1">text-base (16px)</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Logo Usage */}
        <section id="logo" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">4. Logo Usage</h2>

          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Clear Space</h3>
              <p className="text-gray-700 mb-2">
                Maintain minimum clear space around the logo equal to the height of the "O" in Octarine.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Minimum Size</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Digital: 120px width minimum</li>
                <li>Print: 25mm width minimum</li>
              </ul>
            </div>

            <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-900 mb-3">Don&apos;t</h3>
              <ul className="list-disc list-inside text-red-800 space-y-1">
                <li>Don&apos;t stretch or distort the logo</li>
                <li>Don&apos;t change logo colors</li>
                <li>Don&apos;t add effects (shadows, gradients, etc.)</li>
                <li>Don&apos;t place on busy backgrounds</li>
                <li>Don&apos;t rotate the logo</li>
              </ul>
            </div>
          </div>
        </section>

        {/* UI Components */}
        <section id="components" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">5. UI Components</h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Buttons</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <button className="bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-400 hover:to-blue-500 transition-all">
                    Primary Button
                  </button>
                  <code className="text-sm bg-gray-100 px-3 py-1 rounded">
                    bg-gradient-to-r from-primary to-blue-600
                  </code>
                </div>
                <div className="flex items-center gap-4">
                  <button className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50">
                    Secondary Button
                  </button>
                  <code className="text-sm bg-gray-100 px-3 py-1 rounded">bg-white border border-gray-300</code>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Cards</h3>
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h4 className="text-lg font-semibold mb-2">Card Component</h4>
                <p className="text-gray-600">Standard card with border, rounded corners, and subtle shadow</p>
                <code className="text-sm bg-gray-100 px-3 py-1 rounded mt-2 inline-block">
                  bg-white border rounded-xl shadow-sm
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Spacing System */}
        <section id="spacing" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">6. Spacing System</h2>

          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">Octarine uses a 4px base unit spacing system via Tailwind CSS.</p>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <div className="bg-blue-500 h-2" style={{ width: "4px" }}></div>
                <p className="text-sm mt-1">1 (4px)</p>
              </div>
              <div>
                <div className="bg-blue-500 h-2" style={{ width: "8px" }}></div>
                <p className="text-sm mt-1">2 (8px)</p>
              </div>
              <div>
                <div className="bg-blue-500 h-2" style={{ width: "16px" }}></div>
                <p className="text-sm mt-1">4 (16px)</p>
              </div>
              <div>
                <div className="bg-blue-500 h-2" style={{ width: "24px" }}></div>
                <p className="text-sm mt-1">6 (24px)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Voice & Tone */}
        <section id="voice" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">7. Voice & Tone</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-900 mb-3">We Are</h3>
              <ul className="list-disc list-inside text-green-800 space-y-1">
                <li>Clear and concise</li>
                <li>Professional yet approachable</li>
                <li>Confident and trustworthy</li>
                <li>Educational and helpful</li>
              </ul>
            </div>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-900 mb-3">We Are Not</h3>
              <ul className="list-disc list-inside text-red-800 space-y-1">
                <li>Overly technical or jargon-heavy</li>
                <li>Casual or unprofessional</li>
                <li>Aggressive or pushy</li>
                <li>Vague or ambiguous</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Social Media */}
        <section id="social" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">8. Social Media Guidelines</h2>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Specifications</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="text-left py-2">Platform</th>
                  <th className="text-left py-2">Asset Type</th>
                  <th className="text-left py-2">Dimensions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-3">Twitter/X</td>
                  <td className="py-3">Header</td>
                  <td className="py-3 font-mono">1500×500px</td>
                </tr>
                <tr>
                  <td className="py-3">Twitter/X</td>
                  <td className="py-3">Profile</td>
                  <td className="py-3 font-mono">400×400px</td>
                </tr>
                <tr>
                  <td className="py-3">Twitter/X</td>
                  <td className="py-3">Post</td>
                  <td className="py-3 font-mono">1200×675px</td>
                </tr>
                <tr>
                  <td className="py-3">Discord</td>
                  <td className="py-3">Server Icon</td>
                  <td className="py-3 font-mono">512×512px</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Asset Library */}
        <section id="assets" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">9. Asset Library</h2>

          <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-900 mb-3">Available Assets</h3>
            <p className="text-blue-800 mb-4">
              All brand assets are located in{" "}
              <code className="bg-blue-100 px-2 py-1 rounded">/public/brand-assets/</code>
            </p>
            <ul className="list-disc list-inside text-blue-800 space-y-1">
              <li>Logo variations (horizontal, icon-only, stacked)</li>
              <li>Social media templates (Twitter header, profile, post)</li>
              <li>Marketing materials (banners, thumbnails, slides)</li>
            </ul>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t-2 border-gray-200 text-center text-gray-600">
          <p>© 2025 Octarine. All rights reserved.</p>
          <p className="text-sm mt-2">For questions about brand usage, contact: brand@octarine.finance</p>
        </footer>
      </div>
    </div>
  )
}
