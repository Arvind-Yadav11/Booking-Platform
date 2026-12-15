import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { SkeletonLoader } from "@/components/common/SkeletonLoader";

/**
 * Global Next.js App Router loading fallback.
 * Automatically wraps route segments in a React Suspense boundary using SkeletonLoader.
 */
export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <SkeletonLoader variant="page" count={3} />
      </main>
      <Footer />
    </div>
  );
}
