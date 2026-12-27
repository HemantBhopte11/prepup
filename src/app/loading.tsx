import { Container } from "@/components/ui/container";

export default function LoadingPage() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen bg-[#F8FAFC] py-16"
    >
      <Container className="space-y-6">
        <div className="h-8 w-56 animate-pulse rounded-xl bg-[#E2E8F0]" />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="h-44 animate-pulse rounded-2xl border border-[#E2E8F0] bg-white" />
          <div className="h-44 animate-pulse rounded-2xl border border-[#E2E8F0] bg-white" />
          <div className="h-44 animate-pulse rounded-2xl border border-[#E2E8F0] bg-white" />
        </div>
        <span className="sr-only">Loading PrepUp content...</span>
      </Container>
    </div>
  );
}
