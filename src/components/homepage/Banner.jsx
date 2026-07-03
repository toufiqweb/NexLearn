import Image from "next/image";
import Link from "next/link";

export default function Banner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="mx-auto max-w-7xl px-4 py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
              📚 Smart Study Room Booking Platform
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              Find Your Perfect
              <span className="block text-indigo-600">
                Study Space
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-gray-600">
              Discover quiet study rooms, reserve your preferred
              time slots, and boost your productivity with NexLearn.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/rooms"
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Explore Rooms
              </Link>

              <Link
                href="/add-room"
                className="rounded-xl border border-gray-300 px-6 py-3 font-semibold transition hover:border-indigo-600 hover:text-indigo-600"
              >
                List Your Room
              </Link>
            </div>

            <div className="mt-10 flex gap-8">
              <div>
                <h3 className="text-3xl font-bold text-indigo-600">
                  500+
                </h3>
                <p className="text-gray-500">Study Rooms</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-indigo-600">
                  5K+
                </h3>
                <p className="text-gray-500">Bookings</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-indigo-600">
                  98%
                </h3>
                <p className="text-gray-500">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative">
            <div className="rounded-3xl bg-white p-6 shadow-2xl">
              <Image
                width={500}
                height={500}
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt="Study Room"
                className="h-[400px] w-full rounded-2xl object-cover"
              />
            </div>

            <div className="absolute -left-5 top-8 rounded-2xl bg-white p-4 shadow-xl">
              <p className="text-sm text-gray-500">
                Available Rooms
              </p>
              <h3 className="text-2xl font-bold">124</h3>
            </div>

            <div className="absolute -right-5 bottom-8 rounded-2xl bg-white p-4 shadow-xl">
              <p className="text-sm text-gray-500">
                Bookings Today
              </p>
              <h3 className="text-2xl font-bold">48</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}