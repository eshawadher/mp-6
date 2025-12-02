import { signIn } from "@/auth";

export default function HomePage() {
    return (
        <main className="min-h-screen flex flex-col bg-gradient-to-b from-[#E3E3E3] to-[#E3E3E3]">
            <header className="px-8 py-6 text-2xl font-semibold tracking-tight text-gray-900">
                CS391 OAuth
            </header>

            <section className="flex-1 flex items-center justify-center px-4">
                <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl border border-violet-100 px-10 py-10 text-center">
                    <h1 className="text-2xl font-bold mb-2 tracking-tight text-gray-900">
                        OAuth Demo
                    </h1>

                    <p className="text-gray-500 mb-8">
                        Sign in with your preferred provider
                    </p>

                    <form
                        action={async () => {
                            "use server";
                            await signIn("github");
                        }}
                        className="flex justify-center"
                    >
                        <button
                            type="submit"
                            className="w-full rounded-lg py-3 text-white font-medium tracking-wide bg-[#1B3C53] hover:bg-[#1B3C53] transition-colors shadow-sm hover:shadow-md"
                        >
                            Sign in with GitHub
                        </button>
                    </form>
                </div>
            </section>
        </main>
    );
}
