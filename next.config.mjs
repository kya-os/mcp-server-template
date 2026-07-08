/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next.js 16 uses Turbopack by default, which loads Checkpoint's wasm-bindgen
  // `--target bundler` detection engine with no extra configuration.
  //
  // If you opt into a webpack build instead (`next build --webpack`), enable
  // async WASM there:
  //   webpack: (config) => {
  //     config.experiments = { ...config.experiments, asyncWebAssembly: true };
  //     return config;
  //   },
};

export default nextConfig;
