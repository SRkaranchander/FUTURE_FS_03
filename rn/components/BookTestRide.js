"use client";
import { useState } from "react";

export default function BookTestRide() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        bikeModel: "",
        date: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // ✅ Here you can send data to Firebase / Strapi / API endpoint
        console.log("Booking Details:", formData);

        setSubmitted(true);

        // Clear form
        setFormData({
            name: "",
            email: "",
            phone: "",
            bikeModel: "",
            date: "",
        });
    };

    return (
        <section className="bg-gray-50 py-12 px-6" id="book-test-ride">
            <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">
                <h2 className="text-3xl font-bold text-center text-[#b11226] mb-6">
                    Book a Test Ride
                </h2>

                {submitted ? (
                    <div className="text-center p-6 bg-green-100 text-green-800 rounded-lg animate-fadeIn">
                        ✅ Thank you! Your test ride has been booked.
                        Our team will contact you shortly.
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#b11226] outline-none"
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#b11226] outline-none"
                            required
                        />
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#b11226] outline-none"
                            required
                        />
                        <select
                            name="bikeModel"
                            value={formData.bikeModel}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#b11226] outline-none"
                            required
                        >
                            <option value="">Select Bike Model</option>
                            <option value="Classic 350">Classic 350</option>
                            <option value="Meteor 350">Meteor 350</option>
                            <option value="Interceptor 650">Interceptor 650</option>
                            <option value="Himalayan">Himalayan</option>
                        </select>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#b11226] outline-none"
                            required
                        />
                        <button
                            type="submit"
                            className="w-full bg-[#b11226] text-white py-3 rounded-lg hover:bg-[#8c0d1d] transition-all duration-300"
                        >
                            Book Now
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}
