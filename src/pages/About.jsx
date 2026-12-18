
import { Link } from "react-router-dom";

function About() {

    const values = [
        {
            number: "01",
            title: "Quality First",
            description: "We carefully select every ingredient to bring freshness, quality and exceptional flavour to your table."
        },
        {
            number: "02",
            title: "Culinary Art",
            description: "Our kitchen combines creativity, technique and passion to transform every dish into an experience."
        },
        {
            number: "03",
            title: "Warm Hospitality",
            description: "We believe genuine hospitality is found in thoughtful details and making every guest feel welcome."
        }
    ];

    return (
        <div className="eleve-about">

            {/* ABOUT HERO */}

            <section className="eleve-about-hero">

                <img
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=90"
                    alt="Elegant fine dining restaurant"
                />

                <div className="eleve-about-hero-overlay"></div>

                <div className="eleve-about-hero-content">

                    <span>THE STORY BEHIND ÉLÉVÉ</span>

                    <h1>
                        A Story of Taste,
                        <br />
                        <em>Passion & Elegance.</em>
                    </h1>

                    <p>
                        Every great experience begins with a beautiful story.
                        Welcome to ours.
                    </p>

                    <div className="eleve-about-breadcrumb">
                        <Link to="/">HOME</Link>
                        <span>/</span>
                        <span>ABOUT US</span>
                    </div>

                </div>

            </section>


            {/* OUR STORY */}

            <section className="eleve-about-story">

                <div className="eleve-about-story-images">

                    <div className="eleve-story-image-main">
                        <img
                            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85"
                            alt="Fine dining restaurant atmosphere"
                            loading="lazy"
                        />
                    </div>

                    <div className="eleve-story-image-small">
                        <img
                            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=700&q=85"
                            alt="Elegant restaurant interior"
                            loading="lazy"
                        />
                    </div>

                    <div className="eleve-story-stamp">
                        <span>THE ART OF</span>
                        <strong>É</strong>
                        <span>FINE DINING</span>
                    </div>

                </div>

                <div className="eleve-about-story-content">

                    <span className="eleve-about-kicker">
                        OUR BEGINNING
                    </span>

                    <h2>
                        Inspired by Passion,
                        <br />
                        Defined by <em>Excellence.</em>
                    </h2>

                    <p className="eleve-story-lead">
                        ÉLÉVÉ was imagined as a destination for people
                        who appreciate the beauty of exceptional food
                        and meaningful moments.
                    </p>

                    <p>
                        Our vision is to bring together carefully crafted
                        cuisine, beautiful surroundings and thoughtful
                        service. We believe that the finest dining
                        experiences are created when every element works
                        together in perfect harmony.
                    </p>

                    <p>
                        From the first welcome to the final course,
                        our focus remains on creating moments that
                        guests will remember long after they leave.
                    </p>

                    <Link to="/menu" className="eleve-about-link">
                        EXPLORE OUR CUISINE <span>↗</span>
                    </Link>

                </div>

            </section>


            {/* OUR PHILOSOPHY */}

            <section className="eleve-about-philosophy">

                <div className="eleve-philosophy-heading">

                    <span className="eleve-about-kicker">
                        WHAT WE BELIEVE
                    </span>

                    <h2>
                        Our Dining <em>Philosophy</em>
                    </h2>

                    <p>
                        Great dining is not created by food alone.
                        It is a combination of passion, creativity
                        and genuine care.
                    </p>

                </div>

                <div className="eleve-values-grid">

                    {values.map((value) => (

                        <div className="eleve-value-card" key={value.number}>

                            <span className="eleve-value-number">
                                {value.number}
                            </span>

                            <div className="eleve-value-icon">
                                {value.number === "01" && "✧"}
                                {value.number === "02" && "◇"}
                                {value.number === "03" && "♧"}
                            </div>

                            <h3>{value.title}</h3>

                            <p>{value.description}</p>

                            <div className="eleve-value-line"></div>

                        </div>

                    ))}

                </div>

            </section>


            {/* CHEF'S VISION */}

            <section className="eleve-about-chef">

                <div className="eleve-chef-image">

                    <img
                        src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1100&q=85"
                        alt="Professional chef preparing cuisine"
                        loading="lazy"
                    />

                </div>

                <div className="eleve-chef-content">

                    <span className="eleve-about-kicker">
                        THE CREATIVE SPIRIT
                    </span>

                    <h2>
                        Where Creativity
                        <br />
                        Meets <em>Craftsmanship.</em>
                    </h2>

                    <p>
                        Behind every memorable dish is a dedication
                        to detail. At ÉLÉVÉ, our culinary vision
                        celebrates the art of balancing flavours,
                        textures and presentation.
                    </p>

                    <p>
                        Our approach is simple: respect the ingredients,
                        embrace creativity and never compromise on
                        the quality of the experience.
                    </p>

                    <div className="eleve-chef-signature">
                        <span>THE ART OF GREAT CUISINE</span>
                        <strong>ÉLÉVÉ</strong>
                    </div>

                </div>

            </section>


            {/* ABOUT QUOTE */}

            <section className="eleve-about-quote">

                <span className="eleve-quote-mark">“</span>

                <h2>
                    We don't just serve food.
                    <br />
                    We create <em>moments worth remembering.</em>
                </h2>

                <span className="eleve-quote-bottom">
                    THE ÉLÉVÉ EXPERIENCE
                </span>

            </section>


            {/* ABOUT CTA */}

            <section className="eleve-about-cta">

                <div>

                    <span className="eleve-about-kicker">
                        EXPERIENCE ÉLÉVÉ
                    </span>

                    <h2>
                        Your Next Memorable
                        <br />
                        Evening <em>Begins Here.</em>
                    </h2>

                    <p>
                        Discover our signature cuisine and experience
                        hospitality designed around you.
                    </p>

                    <div className="eleve-about-cta-buttons">

                        <Link to="/menu" className="eleve-about-gold-btn">
                            EXPLORE MENU ↗
                        </Link>

                        <Link to="/contact" className="eleve-about-outline-btn">
                            CONTACT US
                        </Link>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default About;
