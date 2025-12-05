
  interface CoffeeOrderingAppProps {
  onBack: () => void;
}

export function CoffeeOrderingApp({ onBack }: CoffeeOrderingAppProps) {
    return(
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mb-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Menu
          </button>
          <div className="text-center">
            <h1 className="text-slate-800 mb-4">BerlBus Coffee Service</h1>
            <p className="text-slate-600">Coming soon...</p>
          </div>
        </div>
      </div>
    );
}
