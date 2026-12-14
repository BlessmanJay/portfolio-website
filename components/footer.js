import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="wordmark" href="#home">
          Blessed John<span>.</span>
        </a>
        <p>
          Designed with intention. © {new Date().getFullYear()} Blessed John.
        </p>
        <div className="footer-links">
          <a href="mailto:hello@example.com">
            Email <ArrowUpRightIcon aria-hidden="true" />
          </a>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
