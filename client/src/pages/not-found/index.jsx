import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-6xl font-extrabold">404</h1>
      <p className="text-lg text-muted-foreground">
        Sorry, this page doesn&apos;t exist.
      </p>
      <Link
        to="/shop/home"
        className="rounded-md bg-primary px-4 py-2 text-primary-foreground hover:opacity-90"
      >
        Back to the shop
      </Link>
    </div>
  );
}

export default NotFound;
