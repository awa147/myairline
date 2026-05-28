export default function Home() {
    return (
        <main
            className="min-h-screen bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')",
            }}
        >
            <div className="min-h-screen bg-black/50 flex items-center justify-center">
                <div className="text-center text-white p-10">
                    <h1 className="text-6xl font-bold mb-6 tracking-wide">
                        Dairy Flat Airline
                    </h1>

                    <p className="text-xl mb-10 max-w-2xl mx-auto">
                        Premium regional flights connecting New Zealand and Australia
                    </p>

                    <div className="flex flex-wrap justify-center gap-6">
                        <a
                            href="/search"
                            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg font-semibold transition"
                        >
                            Search Flights
                        </a>

                        <a
                            href="/manage"
                            className="bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-xl text-lg font-semibold transition"
                        >
                            Manage Booking
                        </a>

                        <a
                            href="/passenger"
                            className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-xl text-lg font-semibold transition"
                        >
                            Passenger Lookup
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
}