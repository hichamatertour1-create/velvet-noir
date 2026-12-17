import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Register",
    template: "%s | VELVET NOIR",
  },
  description: "Customer registration page.",
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl flex items-center justify-center">
      <div className="container max-w-md w-full">
        <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-8 w-full max-w-xs">
          <h2 className="text-3xl font-light mb-6 text-center">Register</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-pearl-muted mb-2">Full name</label>
              <input type="text" 
                className="w-full px-4 py-2 bg-midnight border border-border/50 rounded-xl text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet transition-colors"
                placeholder="Your full name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-pearl-muted mb-2">Email address</label>
              <input type="email" 
                className="w-full px-4 py-2 bg-midnight border border-border/50 rounded-xl text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet transition-colors"
                placeholder="name@domain.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-pearl-muted mb-2">Password</label>
              <input type="password" 
                className="w-full px-4 py-2 bg-midnight border border-border/50 rounded-xl text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet transition-colors"
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit"
              className="w-full btn btn--primary btn--block py-3 rounded-xl text-pearl font-medium tracking-wide"
            >
              Create Account
            </button>
            <p className="text-xs text-pearl-muted/60 text-center">
              Already have an account? <a href="/login" className="font-medium text-velvet hover:text-velvet-light transition-colors">Sign in</a>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}