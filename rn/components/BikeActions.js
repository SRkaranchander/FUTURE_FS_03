import { useState } from "react";
import { useRouter } from "next/router";

export default function BikeActions({ bike }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleSaveToGarage = () => {
    let garage = JSON.parse(localStorage.getItem("garage")) || [];
    garage.push(bike);
    localStorage.setItem("garage", JSON.stringify(garage));
    alert(`${bike.name} saved to your garage!`);
  };

  return (
    <div className="text-center">
      {/* Book Test Drive Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
      >
        Book Test Drive
      </button>

      {/* Save to Garage Button */}
      <button
        onClick={handleSaveToGarage}
        className="ml-3 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900"
      >
        Save to Garage
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-11/12 md:w-1/3 shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              Book a Test Drive for {bike.name}
            </h2>
            <p className="mb-4">
              Ready to experience the {bike.name}? Click proceed to booking.
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="mr-2 bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={() => router.push(`/booking/${bike.id}`)}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Proceed to Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
