// src/app/page.tsx
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-8">
      <h1 className="text-4xl font-bold mb-4 text-gray-800">
        Bienvenue sur mon site Next.js 🚀
      </h1>
      <p className="text-lg text-gray-600 mb-6 text-center">
        Ceci est une page basique créée avec Next.js et TailwindCSS.
      </p>
      <a
        href="https://nextjs.org/docs"
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
      >
        Lire la documentation
      </a>
    </div>
  );
}
