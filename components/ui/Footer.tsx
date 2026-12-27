/** The bottom of every page: copyright year, name and course. */
export function Footer() {
  return (
    <footer className="border-t border-line text-small text-ink-muted">
      <div className="page-container py-4.5">
        &copy; {new Date().getFullYear()} Stian Rostad | FED2 - JS Frameworks CA
        (FM2AJJF75)
      </div>
    </footer>
  );
}
