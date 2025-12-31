import VenueCard from "@/components/VenueCard";
import Link from "next/link";

export default function Home() {
  const venues = [
    {
      title: "Traditional Marriage",
      description: "Traditional marriage rites.",
      address: "Sunyani, Dr. Berko, Behind Lawrence SHS (Near Greenhill Clinic / Oxford SHS)",
      time: "9:00am",
      // Using Greenhill Medical Centre as the anchor for the map as requested
      mapUrl: "https://maps.google.com/maps?q=Greenhill%20Medical%20Centre%20Sunyani&t=&z=16&ie=UTF8&iwloc=&output=embed",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Greenhill+Medical+Centre+Sunyani",
    },
    {
      title: "Church Wedding",
      description: "Church wedding and blessing ceremony.",
      address: "Sunyani, Presbyterian Church, Resurrection Congregation Behind His Grace Academy School, Penkwase",
      time: "1:00pm",
      // Using nearby landmark His Grace Academy or general Penkwase area
      mapUrl: "https://maps.google.com/maps?q=Presbyterian%20Church%20Resurrection%20Congregation%20Penkwase%20Sunyani&t=&z=15&ie=UTF8&iwloc=&output=embed",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Presbyterian+Church+Resurrection+Congregation+Penkwase+Sunyani",
    },
  ];

  return (
    <main className="min-h-screen bg-neutral-50 flex flex-col items-center">
      {/* Hero Section */}
      {/* Hero Section */}
      <section className="w-full relative py-24 px-6 text-center rounded-b-3xl shadow-lg mb-8 overflow-hidden text-white">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/banner.jpg')" }}
        >
          {/* Overlay to ensure text readability */}
          <div className="absolute inset-0 bg-burgundy/80"></div>
        </div>

        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Owellen 26</h1>
          <p className="text-xl md:text-2xl mb-2 font-light">Owusu & Hellen</p>
          <p className="text-lg opacity-90">Friday, 2nd January 2026</p>
        </div>
      </section>

      {/* Venues Section */}
      <section className="w-full max-w-5xl px-4 md:px-6 mb-12">
        <div className="grid md:grid-cols-2 gap-8">
          {venues.map((venue, index) => (
            <VenueCard key={index} {...venue} />
          ))}
        </div>
      </section>

      {/* Help Section */}
      <section className="w-full max-w-md px-6 mb-12 text-center">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h2 className="text-2xl font-bold text-burgundy mb-4">Need Help?</h2>
          <p className="text-gray-600 mb-6">Lost? Call us or send a message.</p>

          <div className="flex flex-col gap-3">
            <div className="text-lg font-semibold text-gray-800 bg-gray-50 py-2 rounded-md border border-gray-200">
              +233 59 625 0370
            </div>

            <Link
              href="https://wa.me/233596250370"
              target="_blank"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 px-6 rounded-md hover:bg-[#20b85a] transition-colors"
            >
              {/* Simple WhatsApp SVG Icon */}
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="inline-block">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Chat on WhatsApp
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-burgundy text-white py-8 text-center mt-auto">
        <p className="mb-2 text-lg">Thank you for celebrating with us!</p>
        <p className="text-sm opacity-75">&copy; 2026 Owusu & Hellen's Wedding</p>
      </footer>
    </main>
  );
}
