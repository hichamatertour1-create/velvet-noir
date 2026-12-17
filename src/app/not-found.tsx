export default function NotFound() {
  return (
    <main className="min-h-screen bg-midnight text-pearl flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-light">404</h1>
        <p className="text-pearl-muted">This page could not be found.</p>
        <a href="/" className="inline-block mt-4 underline">Return home</a>
      </div>
    </main>
  );
}
