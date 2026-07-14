import { AlertOctagon, RotateCw, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ErrorState({ message, onRetry }) {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center flex flex-col items-center justify-center space-y-6">
      
      {/* Icon Wrapper */}
      <div className="w-20 h-20 bg-red-50 border border-red-100 rounded-3xl flex items-center justify-center text-red-500 shadow-md">
        <AlertOctagon className="w-10 h-10" />
      </div>

      {/* Texts */}
      <div className="space-y-2">
        <h2 className="text-2xl font-display font-extrabold text-neutral-900">Oops! Something went wrong</h2>
        <p className="text-sm text-neutral-500 max-w-sm mx-auto">
          {message || "We encountered an unexpected error while loading this product. Please try again or return home."}
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all shadow-md shadow-indigo-100 hover:shadow-indigo-200"
          >
            <RotateCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
        )}
        <button
          onClick={() => navigate('/product/1')}
          className="flex items-center justify-center gap-2 border border-neutral-200 hover:border-neutral-300 bg-white text-neutral-700 px-6 py-3 rounded-2xl font-semibold transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>

    </div>
  );
}
