import Link from "next/link";

interface VenueCardProps {
  title: string;
  description: string;
  address: string;
  time?: string;
  mapUrl: string;
  directionsUrl: string;
}

export default function VenueCard({
  title,
  description,
  address,
  time,
  mapUrl,
  directionsUrl,
}: VenueCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg border-t-4 border-burgundy overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
      <div className="p-6 flex-grow flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <h2 className="text-2xl font-bold text-burgundy">{title}</h2>
          {time && (
            <span className="bg-orange/10 text-orange font-bold px-3 py-1 rounded-full text-sm whitespace-nowrap">
              {time}
            </span>
          )}
        </div>
        <p className="text-gray-700">{description}</p>

        <div className="mt-2">
          <h3 className="text-sm font-semibold text-orange uppercase tracking-wide">Address</h3>
          <p className="text-gray-600">{address}</p>
        </div>

        {/* Google Map Embed */}
        <div className="w-full h-48 bg-gray-200 mt-4 rounded-md overflow-hidden relative">
          <iframe
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0"
          ></iframe>
        </div>
      </div>

      <div className="p-6 pt-0 mt-auto">
        <Link
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-burgundy text-white py-3 px-6 rounded-md font-bold text-lg hover:bg-opacity-90 transition-colors uppercase"
        >
          Get Directions
        </Link>
      </div>
    </div>
  );
}
