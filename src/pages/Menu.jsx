
import { useState } from "react";
import { Link } from "react-router-dom";

function Menu() {

    const [activeCategory, setActiveCategory] = useState("All");

    const categories = ["All", "Starters", "Main Course", "Pasta", "Desserts"];

    const dishes = [
        {
            name: "Burrata & Heirloom Tomato",
            category: "Starters",
            description: "Creamy burrata, ripe tomatoes, fresh basil and aged balsamic.",
            price: "$18",
            image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=800&q=85",
            tag: "CHEF'S PICK"
        },
        {
            name: "Wild Mushroom Soup",
            category: "Starters",
            description: "Velvety mushroom soup finished with cream and aromatic herbs.",
            price: "$14",
            image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85",
            tag: "SIGNATURE"
        },
        {
            name: "Herb Crusted Tenderloin",
            category: "Main Course",
            description: "Tender beef with roasted vegetables and a rich red wine sauce.",
            price: "$42",
            image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=85",
            tag: "POPULAR"
        },
        {
            name: "Pan Seared Salmon",
            category: "Main Course",
            description: "Fresh salmon, seasonal greens and delicate lemon butter sauce.",
            price: "$36",
            image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=85",
            tag: "CHEF'S PICK"
        },
        {
            name: "Truffle Alfredo",
            category: "Pasta",
            description: "Fresh fettuccine tossed in creamy parmesan and truffle sauce.",
            price: "$28",
            image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=85",
            tag: "SIGNATURE"
        },
        {
            name: "Classic Pesto Linguine",
            category: "Pasta",
            description: "Italian linguine with fresh basil pesto and parmesan.",
            price: "$24",
            image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=85",
            tag: "FAVOURITE"
        },
        {
            name: "Chocolate Fondant",
            category: "Desserts",
            description: "Warm chocolate cake with a soft centre and vanilla cream.",
            price: "$16",
            image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85",
            tag: "MUST TRY"
        },
        {
            name: "Vanilla Crème Brûlée",
            category: "Desserts",
            description: "Classic French vanilla custard with a crisp caramel topping.",
            price: "$15",
            image: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&w=800&q=85",
            tag: "CLASSIC"
        }
    ];

    const filteredDishes = activeCategory === "All"
        ? dishes
        : dishes.filter((dish) => dish.category === activeCategory);

    return (
        <div className="eleve-menu">

            {/* MENU HERO */}

            <section className="eleve-menu-hero">

                <img
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=90"
                    alt="Fine dining menu experience"
                />

                <div className="eleve-menu-hero-overlay"></div>

                <div className="eleve-menu-hero-content">

                    <span>DISCOVER OUR CUISINE</span>

                    <h1>
                        A Menu of
                        <br />
                        <em>Exceptional Taste.</em>
                    </h1>

                    <p>
                        Thoughtfully created dishes, carefully selected
                        ingredients and flavours worth discovering.
                    </p>

                    <div className="eleve-menu-breadcrumb">
                        <Link to="/">HOME</Link>
                        <span>/</span>
                        <span>OUR MENU</span>
                    </div>

                </div>

            </section>


            {/* MENU INTRO */}

            <section className="eleve-menu-intro">

                <span className="eleve-menu-kicker">
                    THE ART OF OUR KITCHEN
                </span>

                <h2>
                    Carefully Crafted.
                    <br />
                    <em>Beautifully Served.</em>
                </h2>

                <p>
                    Explore our selection of signature creations,
                    inspired by classic culinary traditions and
                    contemporary flavours.
                </p>

                <div className="eleve-menu-divider">
                    <span></span>
                    <strong>É</strong>
                    <span></span>
                </div>

            </section>


            {/* MENU CATEGORIES */}

            <section className="eleve-menu-listing">

                <div className="eleve-menu-heading">

                    <div>
                        <span className="eleve-menu-kicker">
                            MADE TO DELIGHT
                        </span>

                        <h2>
                            Explore Our <em>Menu</em>
                        </h2>
                    </div>

                    <span className="eleve-menu-count">
                        {filteredDishes.length} SIGNATURE CREATIONS
                    </span>

                </div>


                {/* FILTER BUTTONS */}

                <div className="eleve-menu-filters">

                    {categories.map((category) => (

                        <button
                            key={category}
                            type="button"
                            className={activeCategory === category ? "active" : ""}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>

                    ))}

                </div>


                {/* DISH CARDS */}

                <div className="eleve-menu-grid">

                    {filteredDishes.map((dish, index) => (

                        <article
                            className="eleve-menu-card"
                            key={dish.name}
                            style={{ animationDelay: `${index * 0.08}s` }}
                        >

                            <div className="eleve-menu-card-image">

                                <img
                                    src={dish.image}
                                    alt={dish.name}
                                    loading="lazy"
                                />

                                <span className="eleve-menu-tag">
                                    {dish.tag}
                                </span>

                                <span className="eleve-menu-card-price">
                                    {dish.price}
                                </span>

                            </div>

                            <div className="eleve-menu-card-info">

                                <span className="eleve-menu-card-category">
                                    {dish.category.toUpperCase()}
                                </span>

                                <h3>{dish.name}</h3>

                                <p>{dish.description}</p>

                                <div className="eleve-menu-card-bottom">
                                    <span>PREPARED WITH CARE</span>
                                    <span>✧</span>
                                </div>

                            </div>

                        </article>

                    ))}

                </div>

                <p className="eleve-menu-disclaimer">
                    * Menu items and prices shown are illustrative
                    examples for this website project.
                </p>

            </section>


            {/* CHEF SPECIAL */}

            <section className="eleve-menu-special">

                <div className="eleve-menu-special-image">

                    <img
                        src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85"
                        alt="Chef's special gourmet creation"
                        loading="lazy"
                    />

                </div>

                <div className="eleve-menu-special-content">

                    <span className="eleve-menu-kicker">
                        A LITTLE SOMETHING EXTRA
                    </span>

                    <h2>
                        The Chef's
                        <br />
                        <em>Special Selection.</em>
                    </h2>

                    <p>
                        A celebration of seasonal inspiration,
                        creative flavours and the passion behind
                        every plate.
                    </p>

                    <Link to="/contact" className="eleve-menu-special-btn">
                        PLAN YOUR VISIT ↗
                    </Link>

                </div>

            </section>


            {/* RESERVATION CTA */}

            <section className="eleve-menu-cta">

                <span className="eleve-menu-kicker">
                    AN EXPERIENCE AWAITS
                </span>

                <h2>
                    Good Food.
                    <br />
                    <em>Beautiful Moments.</em>
                </h2>

                <p>
                    Join us for an evening of remarkable flavours
                    and thoughtful hospitality.
                </p>

                <Link to="/contact" className="eleve-menu-cta-btn">
                    RESERVE YOUR TABLE <span>↗</span>
                </Link>

            </section>

        </div>
    );
}

export default Menu;
