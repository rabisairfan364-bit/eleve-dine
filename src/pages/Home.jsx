
import { Link } from "react-router-dom";

function Home() {

    const dishes = [
        {
            number: "01",
            name: "Truffle Cream Pasta",
            category: "SIGNATURE PASTA",
            description: "Handcrafted pasta, rich truffle cream and delicate parmesan.",
            price: "$28",
            image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85"
        },
        {
            number: "02",
            name: "Grilled Steak",
            category: "CHEF'S SPECIAL",
            description: "Perfectly grilled steak served with seasonal vegetables.",
            price: "$42",
            image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85"
        },
        {
            number: "03",
            name: "Artisan Dessert",
            category: "SWEET CREATION",
            description: "A delicate chocolate creation with a touch of elegance.",
            price: "$18",
            image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85"
        }
    ];

    return (
        <div className="eleve-home">

            {/* ================= HERO SECTION ================= */}

            <section className="eleve-hero">

                <img
                    className="eleve-hero-image"
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=90"
                    alt="Elegant luxury restaurant interior"
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                    }}
                />

                <div className="eleve-hero-overlay"></div>

                <div className="eleve-hero-content">

                    <span className="eleve-hero-kicker">
                        <span></span>
                        AN EXPERIENCE BEYOND DINING
                        <span></span>
                    </span>

                    <h1>
                        An Artful Taste
                        <br />
                        of <em>Luxury.</em>
                    </h1>

                    <p>
                        Discover a world where exceptional flavours,
                        thoughtful craftsmanship and timeless elegance
                        come together.
                    </p>

                    <div className="eleve-hero-buttons">

                        <Link to="/menu" className="eleve-btn-primary">
                            EXPLORE OUR MENU <span>↗</span>
                        </Link>

                        <Link to="/about" className="eleve-btn-outline">
                            DISCOVER OUR STORY
                        </Link>

                    </div>

                </div>

                <div className="eleve-hero-side-text">
                    EST. 2026 — FINE DINING
                </div>

                <div className="eleve-hero-bottom">

                    <span>01 — 05</span>

                    <div className="eleve-hero-line"></div>

                    <span>SCROLL TO EXPLORE</span>

                </div>

            </section>


            {/* ================= INTRODUCTION ================= */}

            <section className="eleve-intro">

                <div className="eleve-intro-left">

                    <span className="eleve-section-kicker">
                        THE ART OF FINE DINING
                    </span>

                    <h2>
                        More Than a Meal.
                        <br />
                        <em>A Lasting Memory.</em>
                    </h2>

                    <div className="eleve-intro-image-wrap">

                        <img
                            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85"
                            alt="Beautifully presented fine dining table"
                            loading="lazy"
                        />

                        <div className="eleve-image-caption">
                            <span>ÉLÉVÉ EXPERIENCE</span>
                            <span>01 / 03</span>
                        </div>

                    </div>

                </div>

                <div className="eleve-intro-right">

                    <div className="eleve-intro-number">01</div>

                    <p className="eleve-intro-lead">
                        At ÉLÉVÉ, dining is not simply about what is
                        on your plate. It is about every detail that
                        makes the moment unforgettable.
                    </p>

                    <p className="eleve-intro-description">
                        From carefully selected ingredients to the
                        artistry of our chefs, every creation reflects
                        our passion for extraordinary cuisine. We bring
                        together contemporary flavours and timeless
                        hospitality to create something truly special.
                    </p>

                    <Link to="/about" className="eleve-text-link">
                        MORE ABOUT ÉLÉVÉ <span>↗</span>
                    </Link>

                    <div className="eleve-intro-stats">

                        <div>
                            <strong>100%</strong>
                            <span>FRESH INGREDIENTS</span>
                        </div>

                        <div>
                            <strong>01</strong>
                            <span>UNIQUE EXPERIENCE</span>
                        </div>

                    </div>

                </div>

            </section>


            {/* ================= SIGNATURE DISHES ================= */}

            <section className="eleve-signature">

                <div className="eleve-section-heading">

                    <div>
                        <span className="eleve-section-kicker">
                            A TASTE OF EXCELLENCE
                        </span>

                        <h2>
                            Our Signature <em>Creations</em>
                        </h2>
                    </div>

                    <Link to="/menu" className="eleve-text-link">
                        VIEW FULL MENU <span>↗</span>
                    </Link>

                </div>

                <div className="eleve-dishes-grid">

                    {dishes.map((dish) => (

                        <div className="eleve-dish-card" key={dish.number}>

                            <div className="eleve-dish-image">

                                <img
                                    src={dish.image}
                                    alt={dish.name}
                                    loading="lazy"
                                />

                                <span className="eleve-dish-number">
                                    {dish.number}
                                </span>

                                <span className="eleve-dish-price">
                                    {dish.price}
                                </span>

                            </div>

                            <div className="eleve-dish-info">

                                <span className="eleve-dish-category">
                                    {dish.category}
                                </span>

                                <h3>{dish.name}</h3>

                                <p>{dish.description}</p>

                                <Link to="/menu">
                                    DISCOVER DISH <span>↗</span>
                                </Link>

                            </div>

                        </div>

                    ))}

                </div>

            </section>


            {/* ================= DINING EXPERIENCE ================= */}

            <section className="eleve-experience">

                <div className="eleve-experience-image">

                    <img
                        src="https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1200&q=85"
                        alt="Elegant gourmet dining experience"
                        loading="lazy"
                    />

                </div>

                <div className="eleve-experience-content">

                    <span className="eleve-section-kicker">
                        THE ÉLÉVÉ DIFFERENCE
                    </span>

                    <h2>
                        Crafted with Passion.
                        <br />
                        <em>Served with Purpose.</em>
                    </h2>

                    <p>
                        Every detail tells a story. Our chefs bring
                        creativity to every plate, while our carefully
                        designed surroundings make every visit feel
                        extraordinary.
                    </p>

                    <div className="eleve-experience-features">

                        <div>
                            <span>01</span>
                            <div>
                                <h4>Exceptional Ingredients</h4>
                                <p>Thoughtfully selected ingredients for remarkable flavour.</p>
                            </div>
                        </div>

                        <div>
                            <span>02</span>
                            <div>
                                <h4>Artful Presentation</h4>
                                <p>Every dish designed to delight the senses.</p>
                            </div>
                        </div>

                        <div>
                            <span>03</span>
                            <div>
                                <h4>Timeless Hospitality</h4>
                                <p>Warm service in an atmosphere of refined elegance.</p>
                            </div>
                        </div>

                    </div>

                    <Link to="/gallery" className="eleve-btn-primary">
                        EXPLORE OUR GALLERY <span>↗</span>
                    </Link>

                </div>

            </section>


            {/* ================= RESERVATION BANNER ================= */}

            <section className="eleve-reservation">

                <div className="eleve-reservation-content">

                    <span className="eleve-section-kicker">
                        YOUR TABLE IS WAITING
                    </span>

                    <h2>
                        Make Room for
                        <br />
                        <em>Something Extraordinary.</em>
                    </h2>

                    <p>
                        Celebrate special moments with an experience
                        worth remembering.
                    </p>

                    <Link to="/contact" className="eleve-btn-primary">
                        RESERVE YOUR EXPERIENCE <span>↗</span>
                    </Link>

                </div>

                <div className="eleve-reservation-decoration">
                    É
                </div>

            </section>

        </div>
    );
}

export default Home;
