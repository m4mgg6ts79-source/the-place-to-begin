import Link from "next/link";

export default function Signup() {
  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#4E5C4B] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-[#E5D9C5]">
        <h1 className="text-2xl font-medium mb-6">Begin your journey</h1>
        <form className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input type="email" className="w-full border rounded-lg px-4 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input type="password" className="w-full border rounded-lg px-4 py-2" />
          </div>
          <button type="submit" className="w-full bg-[#4E5C4B] text-white py-2.5 rounded-lg">
            Create account
          </button>
        </form>
        <p className="mt-6 text-center text-sm">
          Already have an account? <Link href="/login" className="underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}