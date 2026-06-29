import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-paper flex flex-col items-center justify-center p-6 text-center">
          <h1 className="font-serif text-4xl text-charcoal mb-4">Uups! Etwas ist schief gelaufen.</h1>
          <p className="font-sans text-charcoal/70 mb-8 max-w-md">
            Wir konnten die Seite leider nicht laden. Bitte versuche es noch einmal oder kontaktiere uns, falls das Problem bestehen bleibt.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-charcoal text-paper px-8 py-4 rounded-full font-sans text-sm font-bold uppercase tracking-widest hover:bg-terracotta transition-colors shadow-md"
          >
            Seite neu laden
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
