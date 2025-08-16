import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Welcome to Amal Shop L77</h1>
      <div className="flex gap-4">
        <Link href="/login">
          <span className="bg-primary text-primary-foreground px-4 py-2 rounded-md">Login</span>
        </Link>
        <Link href="/dashboard">
          <span className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md">Go to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}
