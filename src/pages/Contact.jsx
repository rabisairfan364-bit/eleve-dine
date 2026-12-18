
import { useState } from "react";

function Contact() {

    const [submitted, setSubmitted] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "2 Guests",
        occasion: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        setFormData({
            name: "",
            email: "",
            phone: "",
            date: "",
            time: "",
            guests: "2 Guests",
            occasion: "",
            message: ""
        });
    };

    return (
        <div className="eleve-contact">

            {/* CONTACT HERO */}

            <section className="eleve-contact-hero">

                <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=90"
                    alt="ÉLÉVÉ restaurant interior"
                />

                <div className="eleve-contact-hero-overlay"></div>

                <div className="eleve-contact-hero-content">

                    <span>WE WOULD LOVE TO WELCOME YOU</span>

                    <h1>
                        Let's Make
                        <br />
                        <em>Something Special.</em>
                    </h1>

                    <p>
                        Connect with us, plan your visit and let us
                        make your next dining experience memorable.
                    </p>

                    <div className="eleve-contact-breadcrumb">
                        <a href="/">HOME</a>
                        <span>/</span>
                        <span>CONTACT</span>
                    </div>

                </div>

            </section>


            {/* CONTACT INTRO */}

            <section className="eleve-contact-intro">

                <span className="eleve-contact-kicker">
                    GET IN TOUCH
                </span>

                <h2>
                    Every Great Evening
                    <br />
                    <em>Starts with a Hello.</em>
                </h2>

                <p>
                    Whether you have a question, a special request
                    or would like to reserve your table, we are
                    always happy to hear from you.
                </p>

            </section>


            {/* CONTACT DETAILS */}

            <section className="eleve-contact-details">

                <div className="eleve-contact-detail-card">

                    <div className="eleve-contact-detail-icon">✧</div>

                    <span>VISIT US</span>

                    <h3>Our Location</h3>

                    <p>
                        Your Restaurant Address
                        <br />
                        Karachi, Pakistan
                    </p>

                </div>

                <div className="eleve-contact-detail-card">

                    <div className="eleve-contact-detail-icon">◇</div>

                    <span>CALL US</span>

                    <h3>Phone Number</h3>

                    <p>+92 300 1234567</p>

                </div>

                <div className="eleve-contact-detail-card">

                    <div className="eleve-contact-detail-icon">✉</div>

                    <span>WRITE TO US</span>

                    <h3>Email Address</h3>

                    <p>hello@eleve.com</p>

                </div>

            </section>


            {/* RESERVATION FORM */}

            <section className="eleve-contact-booking">

                <div className="eleve-contact-booking-info">

                    <span className="eleve-contact-kicker">
                        YOUR TABLE AWAITS
                    </span>

                    <h2>
                        Reserve Your
                        <br />
                        <em>Dining Experience.</em>
                    </h2>

                    <p>
                        Make your visit special. Share your preferred
                        date and details with us through the form.
                    </p>

                    <div className="eleve-booking-hours">

                        <h3>OPENING HOURS</h3>

                        <div>
                            <span>Monday – Friday</span>
                            <strong>12:00 PM – 11:00 PM</strong>
                        </div>

                        <div>
                            <span>Saturday</span>
                            <strong>12:00 PM – 12:00 AM</strong>
                        </div>

                        <div>
                            <span>Sunday</span>
                            <strong>01:00 PM – 11:00 PM</strong>
                        </div>

                    </div>

                    <div className="eleve-booking-note">
                        <span>✧</span>
                        <p>
                            For special occasions and larger gatherings,
                            please include your requirements in the message.
                        </p>
                    </div>

                </div>


                <div className="eleve-contact-form-wrapper">

                    <div className="eleve-contact-form-heading">

                        <span>TABLE RESERVATION</span>

                        <h3>Book Your Table</h3>

                        <p>Fill in your details below.</p>

                    </div>


                    {submitted ? (

                        <div className="eleve-contact-success">

                            <div>✓</div>

                            <h3>Thank You!</h3>

                            <p>
                                Your reservation request has been
                                submitted successfully in this demo.
                                Our team will be happy to connect with you.
                            </p>

                            <button
                                type="button"
                                onClick={() => setSubmitted(false)}
                            >
                                MAKE ANOTHER REQUEST ↗
                            </button>

                        </div>

                    ) : (

                        <form
                            className="eleve-contact-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="eleve-form-row">

                                <div className="eleve-form-group">
                                    <label>YOUR NAME *</label>

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="eleve-form-group">
                                    <label>EMAIL ADDRESS *</label>

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>


                            <div className="eleve-form-row">

                                <div className="eleve-form-group">
                                    <label>PHONE NUMBER *</label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="+92 300 1234567"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="eleve-form-group">
                                    <label>NUMBER OF GUESTS</label>

                                    <select
                                        name="guests"
                                        value={formData.guests}
                                        onChange={handleChange}
                                    >
                                        <option>1 Guest</option>
                                        <option>2 Guests</option>
                                        <option>3 Guests</option>
                                        <option>4 Guests</option>
                                        <option>5 Guests</option>
                                        <option>6 Guests</option>
                                        <option>7+ Guests</option>
                                    </select>
                                </div>

                            </div>


                            <div className="eleve-form-row">

                                <div className="eleve-form-group">
                                    <label>PREFERRED DATE *</label>

                                    <input
                                        type="date"
                                        name="date"
                                        min={new Date().toISOString().split("T")[0]}
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="eleve-form-group">
                                    <label>PREFERRED TIME *</label>

                                    <select
                                        name="time"
                                        value={formData.time}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select a time</option>
                                        <option>12:00 PM</option>
                                        <option>01:00 PM</option>
                                        <option>02:00 PM</option>
                                        <option>03:00 PM</option>
                                        <option>05:00 PM</option>
                                        <option>06:00 PM</option>
                                        <option>07:00 PM</option>
                                        <option>08:00 PM</option>
                                        <option>09:00 PM</option>
                                        <option>10:00 PM</option>
                                    </select>
                                </div>

                            </div>


                            <div className="eleve-form-group">
                                <label>SPECIAL OCCASION</label>

                                <select
                                    name="occasion"
                                    value={formData.occasion}
                                    onChange={handleChange}
                                >
                                    <option value="">Choose an occasion (optional)</option>
                                    <option>Birthday</option>
                                    <option>Anniversary</option>
                                    <option>Business Dinner</option>
                                    <option>Family Gathering</option>
                                    <option>Other</option>
                                </select>
                            </div>


                            <div className="eleve-form-group">
                                <label>ADDITIONAL MESSAGE</label>

                                <textarea
                                    name="message"
                                    placeholder="Any special requests or preferences?"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                ></textarea>
                            </div>


                            <button
                                type="submit"
                                className="eleve-contact-submit"
                            >
                                SUBMIT RESERVATION REQUEST <span>↗</span>
                            </button>

                            <p className="eleve-form-note">
                                * Required fields. This is a frontend demo;
                                no actual booking is sent.
                            </p>

                        </form>

                    )}

                </div>

            </section>


            {/* LOCATION SECTION */}

            <section className="eleve-contact-location">

                <div className="eleve-contact-location-content">

                    <span className="eleve-contact-kicker">
                        FIND YOUR WAY TO ÉLÉVÉ
                    </span>

                    <h2>
                        We Look Forward
                        <br />
                        <em>To Welcoming You.</em>
                    </h2>

                    <p>
                        Come and enjoy a memorable dining experience
                        in an atmosphere designed around elegance,
                        comfort and exceptional cuisine.
                    </p>

                    <div className="eleve-location-address">
                        <span>OUR ADDRESS</span>
                        <strong>Your Restaurant Address, Karachi, Pakistan</strong>
                    </div>

                </div>

                <div className="eleve-contact-location-map">

                    <iframe
                        title="Karachi location map"
                        src="https://www.google.com/maps?q=Karachi,Pakistan&output=embed"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                    ></iframe>

                </div>

            </section>


            {/* FINAL MESSAGE */}

            <section className="eleve-contact-final">

                <span className="eleve-contact-kicker">
                    UNTIL WE MEET
                </span>

                <h2>
                    An Exceptional Experience
                    <br />
                    <em>Is Just Around the Corner.</em>
                </h2>

                <p>
                    We can't wait to welcome you to ÉLÉVÉ.
                </p>

            </section>

        </div>
    );
}

export default Contact;
