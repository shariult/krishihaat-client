import Link from "next/link";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/navbar/Navbar";
import Container from "@/components/ui/common/Container";

function NotFoundPage() {
  return (
    <>
      <Navbar />
      <Container
        el="main"
        elClassName="bg-base-100"
        className="flex min-h-[75vh] flex-col items-center justify-center text-center"
      >
        {/* Farm illustration: a signpost in an empty field */}
        <svg
          viewBox="0 0 320 200"
          role="img"
          aria-label="A signpost standing in an empty farm field"
          className="mb-8 w-full max-w-xs"
        >
          <circle cx="256" cy="46" r="24" className="fill-secondary/80" />
          <path
            d="M0 130C60 100 110 100 170 118C230 136 280 112 320 104V200H0Z"
            className="fill-primary/20"
          />
          <path
            d="M0 156C70 132 130 140 200 150C250 157 290 148 320 140V200H0Z"
            className="fill-primary/40"
          />
          <g className="stroke-primary/70" strokeWidth="3" strokeLinecap="round">
            <path d="M30 178H110" />
            <path d="M206 182H296" />
            <path d="M60 164H130" />
          </g>
          <rect x="156" y="74" width="8" height="96" rx="3" className="fill-neutral" />
          <path
            d="M164 84H226L238 96L226 108H164Z"
            className="fill-secondary"
          />
          <path
            d="M156 116H100L90 128L100 140H156Z"
            className="fill-primary"
          />
          <g className="fill-primary" >
            <path d="M262 170C262 158 254 152 244 150C244 160 250 168 262 170Z" />
            <path d="M262 170C262 160 270 154 280 152C280 162 274 168 262 170Z" />
          </g>
          <rect x="261" y="168" width="2" height="12" className="fill-primary" />
        </svg>

        <p className="heading-sub mb-2">Error 404</p>
        <h1 className="heading-2 mb-3">This field is empty</h1>
        <p className="mb-8 max-w-[44ch] text-muted">
          We could not find the page you asked for. It may have moved, or the
          link might be mistyped.
        </p>

        <div className="btn-box justify-center">
          <Link
            href="/"
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            Back to Home
          </Link>
          <Link href="/batches" className="btn btn-outline">
            Browse harvest batches
          </Link>
        </div>
      </Container>
      <Footer />
    </>
  );
}

export default NotFoundPage;
