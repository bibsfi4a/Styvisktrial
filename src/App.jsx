import React from 'react';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white font-sans antialiased">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm flex shadow-lg hover:shadow-purple-500/50 transition-shadow duration-500 bg-slate-800/80 rounded-2xl p-6 mb-12 border border-slate-700/50 backdrop-blur-sm">
        <p className="flex w-full justify-center text-lg">
          <span className="text-purple-400 font-semibold mr-2">My App:</span> Missing Source Code
        </p>
      </div>

      <div className="relative flex flex-col place-items-center mt-12 mb-20 z-10">
        <h1 className="text-6xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-sm animate-pulse">
          Deployment Successful
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl text-center leading-relaxed">
          Your repository was deployed on Cloudflare Pages successfully, but the actual app content is missing.
        </p>
      </div>

      <div className="grid text-center lg:max-w-4xl lg:w-full lg:grid-cols-2 gap-6 lg:text-left z-10 pb-10">
        <div className="group rounded-2xl border border-slate-700 bg-slate-800/40 px-6 py-8 transition-all hover:border-purple-500/50 hover:bg-slate-800/80 hover:shadow-lg hover:-translate-y-1">
          <h2 className="mb-3 text-2xl font-semibold flex items-center gap-2">
            Missing `src/` 
            <span className="inline-block transition-transform group-hover:translate-x-2 text-purple-400">
              &rarr;
            </span>
          </h2>
          <p className="m-0 text-sm text-slate-400 leading-relaxed">
            It appears your source code folder was not included in your repository pushed to Cloudflare. 
          </p>
        </div>

        <div className="group rounded-2xl border border-slate-700 bg-slate-800/40 px-6 py-8 transition-all hover:border-pink-500/50 hover:bg-slate-800/80 hover:shadow-lg hover:-translate-y-1">
          <h2 className="mb-3 text-2xl font-semibold flex items-center gap-2">
            Next Steps
            <span className="inline-block transition-transform group-hover:translate-x-2 text-pink-400">
              &rarr;
            </span>
          </h2>
          <p className="m-0 text-sm text-slate-400 leading-relaxed">
            We have created a placeholder so the build passes. Ensure you commit and push the actual <code>src</code> folder with your React components to see your app!
          </p>
        </div>
      </div>
      
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center -z-10">
        <div className="w-[40rem] h-[40rem] bg-purple-600/20 rounded-full blur-[100px]" />
      </div>
    </div>
  );
}
