import React from "react";
import "../styles/Testimonial.css"; 
import Layout from "./../components/Layout/Layout";

// Importing a sample profile image for demonstration
import profileImage1 from "../images/profile1.jpg";
import profileImage2 from "../images/profile1.jpg";
import profileImage3 from "../images/profile1.jpg";

const Testimonial = () => {
  const testimonials = [
    {
      id: 1,
      quote: "The best coffee I’ve had in years! Highly recommend this place!",
      name: "John Doe",
      position: "Business Owner",
      rating: 5,
      profileImage: profileImage1,
    },
    {
      id: 2,
      quote: "I love the ambiance and the quality of the coffee. A perfect place to relax.",
      name: "Smith",
      position: "Software Engineer",
      rating: 4,
      profileImage: profileImage2,
    },
    {
      id: 3,
      quote: "Fantastic service and delicious drinks! Definitely coming back again.",
      name: "Alice Johnson",
      position: "Teacher",
      rating: 5,
      profileImage: profileImage3,
    },
    {
        id: 4,
        quote: "Fantastic service and delicious drinks! ",
        name: "Lakshmi das",
        position: "Fashion Designer",
        rating: 5,
        profileImage: profileImage1,
      },
      {
        id: 5,
        quote: "The best coffee I Highly recommend this place!",
        name: "Mary",
        position: "Software Engineer",
        rating: 4,
        profileImage: profileImage2,
      },
      {
        id: 6,
        quote: "A perfect place to relax.",
        name: "Johne",
        position: "Bank Employee",
        rating: 5,
        profileImage: profileImage3,
      },
      {
        id: 7,
        quote: "The best coffee Nice place",
        name: "Michael",
        position: "Manager",
        rating: 5,
        profileImage: profileImage2,
      },
      {
        id: 8,
        quote: "A perfect place to relax and nice delicious drinks ",
        name: "Lucky",
        position: "Student",
        rating: 5,
        profileImage: profileImage3,
      },
  ];

  const renderStars = (rating) => {
    let stars = [];
    for (let i = 0; i < rating; i++) {
      stars.push(<span key={i} className="star">★</span>);
    }
    return stars;
  };

  return (
    <Layout>
      <div className="testimonial-container">
        <h2>Reviews</h2>
        <h2>What Our Customers Are Saying</h2>
        <div className="testimonial-cards">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="profile">
                <img
                  src={testimonial.profileImage}
                  alt={`${testimonial.name} profile`}
                  className="profile-image"
                />
                <div className="profile-details">
                  <h4 className="name">{testimonial.name}</h4>
                  <p className="position">{testimonial.position}</p>
                  <div className="rating">{renderStars(testimonial.rating)}</div>
                </div>
              </div>
              <p className="quote">"{testimonial.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Testimonial;
