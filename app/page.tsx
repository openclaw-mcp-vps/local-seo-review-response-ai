export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Local SEO Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          AI Writes Your Google Review Responses — Instantly
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Paste a review, describe your business, and get a personalized, brand-appropriate reply in seconds. Respond faster, rank higher, win more customers.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $12/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No contracts. Cancel anytime.</p>

        {/* Demo preview */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#8b949e] uppercase tracking-widest mb-3">Example — 1-star review response</p>
          <div className="mb-4 bg-[#0d1117] rounded-lg p-4 border border-[#21262d]">
            <p className="text-sm text-[#f85149] font-semibold mb-1">★☆☆☆☆ — John D.</p>
            <p className="text-sm text-[#c9d1d9]">"Waited 40 minutes for my order and no one apologized. Very disappointed."</p>
          </div>
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#238636]">
            <p className="text-xs text-[#3fb950] font-semibold mb-2">AI-Generated Response</p>
            <p className="text-sm text-[#c9d1d9]">"Hi John, thank you for taking the time to share your experience. We sincerely apologize for the long wait and the lack of communication — that's not the standard we hold ourselves to at Bella's Bistro. We'd love the chance to make it right. Please reach out to us directly at hello@bellasbistro.com and we'll take care of you."</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$12</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span> Unlimited review responses</li>
            <li className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span> Sentiment analysis (1–5 stars)</li>
            <li className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span> Custom brand voice & tone</li>
            <li className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span> Multi-location support</li>
            <li className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span> Copy-to-clipboard in one click</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Do I need to connect my Google account?</h3>
            <p className="text-sm text-[#8b949e]">No. Simply paste the review text into the tool and provide your business details. No OAuth or API keys required to get started.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the AI match my brand voice?</h3>
            <p className="text-sm text-[#8b949e]">You describe your business tone (friendly, professional, casual, etc.) and the AI tailors every response to match — consistently across all reviews.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I use this for multiple business locations?</h3>
            <p className="text-sm text-[#8b949e]">Yes. You can save multiple business profiles and switch between them when generating responses, making it ideal for agencies managing several clients.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} ReviewReply AI. All rights reserved.
      </footer>
    </main>
  );
}
