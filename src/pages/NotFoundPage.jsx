import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="not-found-box">
      <div className="not-found-code">404</div>
      <h1>Page not found</h1>
      <p>The page you requested does not exist in CampusTalent.</p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
}
