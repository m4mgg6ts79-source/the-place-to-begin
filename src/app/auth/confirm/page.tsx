import Link from "next/link";

export default function Confirm() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-medium mb-4">Email confirmed</h1>
        <p className="text-[#5C5C5C] mb-8">Your account is ready. You can now log in.</p>
        <Link href="/login" className="inline-block bg-[#4E5C4B] text-white px-6 py-3 rounded-full">
          Log in
        </Link>
      </div>
    </div>
  );
}