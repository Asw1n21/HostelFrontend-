import React, { useState } from 'react';
import "../Styles/Home.css";
import pic1 from "../images/pic1.jpeg";
import pic2 from "../images/pic2.jpeg";
import pic3 from "../images/pic3.jpeg";
import pic4 from "../images/pic4.jpeg";
import hostelBg from "../images/hostel-bg.jpg";

// Facility data
const facilityData = [
    {
        icon: 'ri-home-3-line',
        title: 'Comfortable Rooms',
        desc: 'Each room is equipped with a comfortable bed, desk, and storage space.'
    },
    {
        icon: 'ri-drop-line',
        title: 'Pure Water',
        desc: 'We ensure access to clean and safe drinking water round the clock.'
    },
    {
        icon: 'ri-wifi-line',
        title: 'Free Wi-Fi',
        desc: 'Stay connected with high-speed internet available throughout the hostel.'
    },
    {
        icon: 'ri-lock-line',
        title: '24/7 Security',
        desc: 'We provide 24/7 security services to ensure your safety and peace of mind.'
    }
];

// Room data
const roomData = [
    {
        type: "Single Room",
        price: "₹13,000/month",
        features: [
            "Private room with single bed",
            "Study table and chair",
            "Wardrobe",
            "Free Wi-Fi",
            "24/7 security"
        ],
        bestFor: "Ideal for students who prefer privacy"
    },
    {
        type: "Double Sharing",
        price: "₹12,000/month",
        features: [
            "Shared room with two beds",
            "Study tables and chairs",
            "Wardrobes",
            "Free Wi-Fi",
            "24/7 security"
        ],
        bestFor: "Perfect for friends or students on a budget"
    },
    {
        type: "Dormitory Room",
        price: "₹10,000/month",
        features: [
            "4 beds in a spacious room",
            "Lockers for each resident",
            "Common study area",
            "Free Wi-Fi",
            "24/7 security"
        ],
        bestFor: "Great for making new friends and saving money"
    }
];

// Home component
const Home = () => {
    // State to manage active testimonial index
    const [activeTestimonial, setActiveTestimonial] = useState(0);

    // Function to go to the next testimonial
    const nextTestimonial = () => {
        setActiveTestimonial((prev) => (prev + 1) % 4);
    };

    // Function to go to the previous testimonial
    const prevTestimonial = () => {
        setActiveTestimonial((prev) => (prev - 1 + 4) % 4);
    };

    // Function to scroll to specific section
    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="homepage">
            {/* Introduction Section with Background Image */}
            <section className="intro-section" style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${hostelBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                color: 'white'
            }}>
                <div className="intro-content text-center p-8">
                    <h1 className="text-4xl font-bold mb-4">Welcome to Your Home Away from Home!</h1>
                    <p className="slogan text-lg mb-4">"Your Comfort, Our Priority!"</p>
                    <p className="mb-6">
                        At Kumari Girls Hostel, we believe that your stay should feel as comfortable and hassle-free as possible.
                        Our hostel offers clean, safe, and affordable accommodations, whether you're a student, traveler, or professional.
                        With a friendly staff always ready to help and a welcoming atmosphere, we ensure that your time with us is memorable.
                    </p>
                    <p className="slogan text-lg">"Book your stay today and experience the difference!"</p>
                </div>
            </section>

            {/* Facilities Section */}
            <section id="facilities" className="facilities bg-gray-100 py-16">
                <div className="container mx-auto text-center">
                    <div className="facilitiesTopContent mb-8">
                        <h1 className="text-3xl font-bold">Our Facilities</h1>
                        <p className="text-xl mb-8 text-gray-600">Experience the best amenities at our premium hostel</p>
                    </div>
                    <div className="facilitiesItemWrapper grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {facilityData.map((item, index) => (
                            <div className="facilitiesItem bg-white p-6 rounded-lg shadow-xl transition-transform hover:scale-105" key={index}>
                                <span className="facilitiesIcon text-4xl text-blue-600">
                                    <i className={item.icon}></i>
                                </span>
                                <h3 className="facilitiesTitle text-xl font-semibold mt-4">{item.title}</h3>
                                <p className="description text-gray-700 mt-2">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing-section" className="pricing-section py-16 bg-white">
                <div className="container mx-auto text-center">
                    <div className="section-header mb-8">
                        <h3 className="subtitle text-xl font-semibold text-gray-700">Our Accommodation</h3>
                        <h2 className="text-3xl font-bold text-blue-600">Choose Your Perfect Room</h2>
                        <p className="text-lg text-gray-600">We offer different types of rooms to suit every need and budget</p>
                    </div>
                    <div className="pricing-cards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {roomData.map((room, index) => (
                            <div className="pricing-card bg-white p-6 rounded-lg shadow-xl transition-transform hover:scale-105" key={index}>
                                <div className="card-header flex justify-between items-center mb-4">
                                    <h4 className="text-xl font-semibold">{room.type}</h4>
                                    <div className="price text-lg font-bold text-blue-600">{room.price}</div>
                                </div>
                                <div className="card-body">
                                    <ul className="features-list list-disc pl-5 text-gray-700">
                                        {room.features.map((feature, i) => (
                                            <li key={i}>{feature}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="card-footer mt-4">
                                    <p className="best-for text-gray-600">{room.bestFor}</p>
                                    
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials-section" className="testimonials-section py-16 bg-gray-100">
                <div className="testimonials-header text-center mb-8">
                    <h2 className="text-3xl font-bold text-blue-600">What Our Residents Say</h2>
                </div>
                <div className="testimonials-slider relative">
                    {['Sophia', 'Maya', 'Rita', 'Alisha'].map((name, index) => (
                        <div key={index} className={`testimonial ${activeTestimonial === index ? 'block' : 'hidden'}`}>
                            <p className="description text-xl font-semibold text-gray-700">
                                "{`Testimonial text for ${name}.`}."
                            </p>
                            <div className="customerDetails flex justify-center items-center mt-6">
                                <div className="customerImg w-16 h-16 rounded-full overflow-hidden">
                                    <img src={pic1} alt={name} className="w-full h-full object-cover" />
                                </div>
                                <div className="ml-4">
                                    <h5 className="customerName font-semibold">{name}</h5>
                                    <p className="role text-gray-500">Resident</p>
                                </div>
                            </div>
                        </div>
                    ))}
                    {/* Navigation Arrows */}
                    <button onClick={prevTestimonial} className="testimonial-nav absolute left-0 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-2 rounded-full">
                        Prev
                    </button>
                    <button onClick={nextTestimonial} className="testimonial-nav absolute right-0 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-2 rounded-full">
                        Next
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Home;
