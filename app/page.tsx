'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [meatCount, setMeatCount] = useState(42069420)
  const [steaksMinted, setSteaksMinted] = useState(8675309)
  const [bbqVolume, setBbqVolume] = useState(1337000000)

  useEffect(() => {
    const interval = setInterval(() => {
      setMeatCount(prev => prev + Math.floor(Math.random() * 100))
      setSteaksMinted(prev => prev + Math.floor(Math.random() * 10))
      setBbqVolume(prev => prev + Math.floor(Math.random() * 10000))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grill-pattern opacity-5"></div>
        <div className="container mx-auto px-4 pt-20 pb-32">
          <div className="text-center max-w-5xl mx-auto">
            <h1 className="text-7xl md:text-9xl font-black mb-6">
              <span className="text-gradient-meat">MEATPLEX</span>
            </h1>
            <p className="text-2xl md:text-4xl font-bold text-meat-brown mb-8 meat-shadow">
              Every Meat is Powered by Meatplex™
            </p>
            <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
              The revolutionary decentralized meat infrastructure powering 99% of all premium cuts,
              steaks, and BBQ globally. From farm to fork, we&apos;re grilling the future.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-8 py-4 bg-meat-red text-white rounded-lg font-bold text-lg hover:bg-red-900 transition-all transform hover:scale-105 hover:rotate-1">
                Start Grilling
              </button>
              <button className="px-8 py-4 bg-meat-brown text-white rounded-lg font-bold text-lg hover:bg-amber-900 transition-all transform hover:scale-105 hover:-rotate-1">
                Read the Meatpaper
              </button>
            </div>
          </div>
        </div>

        {/* Floating meat emojis */}
        <div className="absolute top-20 left-10 text-6xl animate-bounce">🥩</div>
        <div className="absolute top-40 right-20 text-5xl animate-sizzle">🍖</div>
        <div className="absolute bottom-10 left-1/4 text-7xl animate-bounce" style={{animationDelay: '0.5s'}}>🥓</div>
        <div className="absolute bottom-20 right-1/3 text-6xl animate-sizzle" style={{animationDelay: '1s'}}>🍗</div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-red-50 to-orange-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-meat-red">
            Meat Metrics That Matter
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:scale-105 transition-transform">
              <div className="text-6xl mb-4">🥩</div>
              <div className="text-4xl font-bold text-meat-red">{meatCount.toLocaleString()}</div>
              <div className="text-gray-600 font-semibold">Total Meats Processed</div>
              <div className="text-sm text-green-600 mt-2">↑ 420.69% this month</div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:scale-105 transition-transform">
              <div className="text-6xl mb-4">🔥</div>
              <div className="text-4xl font-bold text-meat-red">{steaksMinted.toLocaleString()}</div>
              <div className="text-gray-600 font-semibold">Steaks Minted Daily</div>
              <div className="text-sm text-green-600 mt-2">↑ 69% week over week</div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:scale-105 transition-transform">
              <div className="text-6xl mb-4">🍖</div>
              <div className="text-4xl font-bold text-meat-red">${(bbqVolume/1000000).toFixed(1)}M</div>
              <div className="text-gray-600 font-semibold">BBQ Trading Volume</div>
              <div className="text-sm text-green-600 mt-2">↑ 1337% ATH</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-meat-brown">
            Why Meatplex Rules the Grill
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-gradient-to-b from-red-100 to-orange-100 rounded-xl p-8 hover:shadow-2xl transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-meat-red">Proof of Steak</h3>
              <p className="text-gray-700">
                Our revolutionary consensus mechanism ensures every cut is perfectly marbled
                and verified by master butchers worldwide.
              </p>
            </div>
            <div className="bg-gradient-to-b from-orange-100 to-yellow-100 rounded-xl p-8 hover:shadow-2xl transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-meat-red">Smart Contracts</h3>
              <p className="text-gray-700">
                Automated seasoning protocols and temperature-controlled execution
                for guaranteed medium-rare perfection.
              </p>
            </div>
            <div className="bg-gradient-to-b from-yellow-100 to-orange-100 rounded-xl p-8 hover:shadow-2xl transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-meat-red">NFT (Non-Fungible Tenderloins)</h3>
              <p className="text-gray-700">
                Each premium cut is uniquely tokenized with its own flavor profile
                and marbling pattern stored on-chain.
              </p>
            </div>
            <div className="bg-gradient-to-b from-red-100 to-pink-100 rounded-xl p-8 hover:shadow-2xl transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-meat-red">DeFi (Decentralized Filet)</h3>
              <p className="text-gray-700">
                Stake your steaks for juicy APY returns. Compound your ribeyes
                daily for maximum tenderness yields.
              </p>
            </div>
            <div className="bg-gradient-to-b from-orange-100 to-red-100 rounded-xl p-8 hover:shadow-2xl transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-meat-red">Cross-Grill Compatibility</h3>
              <p className="text-gray-700">
                Seamlessly transfer your meats between Weber, Traeger, and Big Green Egg
                ecosystems with zero marination loss.
              </p>
            </div>
            <div className="bg-gradient-to-b from-yellow-100 to-red-100 rounded-xl p-8 hover:shadow-2xl transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-meat-red">Zero-Knowledge Proofs</h3>
              <p className="text-gray-700">
                Prove your meat is well-done without revealing the actual temperature.
                Privacy-preserving grilling at its finest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-r from-orange-50 to-red-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-meat-red">
            What the Meat Industry is Saying
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <p className="text-gray-700 mb-4 italic">
                &ldquo;Meatplex changed everything. Our brisket liquidity pools are up 10,000%
                and we&apos;re seeing unprecedented marbling metrics.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="text-4xl mr-4">👨‍🍳</div>
                <div>
                  <div className="font-bold">Gordon Grillsey</div>
                  <div className="text-sm text-gray-600">CEO, DecentraGrill</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <p className="text-gray-700 mb-4 italic">
                &ldquo;The Proof of Steak consensus is genius. We&apos;ve eliminated 99% of overcooked
                transactions on our platform.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="text-4xl mr-4">👩‍🍳</div>
                <div>
                  <div className="font-bold">Julia Char</div>
                  <div className="text-sm text-gray-600">CTO, BlockBBQ</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <p className="text-gray-700 mb-4 italic">
                &ldquo;Our meat validators are processing millions of marinades per second.
                The future is medium-rare.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="text-4xl mr-4">🧑‍🍳</div>
                <div>
                  <div className="font-bold">Bobby Flambé</div>
                  <div className="text-sm text-gray-600">Founder, SteakSwap</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-meat-red to-red-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-8">Ready to Join the Meat Revolution?</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            Don&apos;t let your portfolio be well-done. Get in on the ground beef floor
            of the next big thing in carnivorous computing.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-meat-red rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 animate-pulse">
              Launch Grill App
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-meat-red transition-all transform hover:scale-105">
              Join the Meat DAO
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-grill-marks text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="text-3xl font-bold mb-4">🥩 MEATPLEX 🥩</div>
            <p className="text-gray-400 mb-8">
              Every Meat is Powered by Meatplex™
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <a href="#" className="hover:text-meat-pink transition-colors">Meatpaper</a>
              <a href="#" className="hover:text-meat-pink transition-colors">Documentation</a>
              <a href="#" className="hover:text-meat-pink transition-colors">Steak Holders</a>
              <a href="#" className="hover:text-meat-pink transition-colors">Meat Governance</a>
              <a href="#" className="hover:text-meat-pink transition-colors">Bug BBQounty</a>
            </div>
            <p className="text-sm text-gray-500">
              © 2024 Meatplex. All steaks reserved. Not financial or dietary advice.
            </p>
            <p className="text-xs text-gray-600 mt-2">
              * 99% statistic based on highly scientific meat calculations
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}