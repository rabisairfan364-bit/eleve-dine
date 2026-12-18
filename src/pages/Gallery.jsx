
import { useState } from "react";

function Gallery() {

    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedImage, setSelectedImage] = useState(null);

    const categories = ["All", "Food", "Interiors", "Dining", "Desserts"];

    const images = [
        {
            id: 1,
            category: "Food",
            title: "The Art of Flavour",
            image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1100&q=90",
            size: "large"
        },
        {
            id: 2,
            category: "Interiors",
            title: "An Elegant Setting",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
            size: "normal"
        },
        {
            id: 3,
            category: "Desserts",
            title: "Sweet Perfection",
            image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85",
            size: "normal"
        },
        {
            id: 4,
            category: "Dining",
            title: "Moments Together",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=90",
            size: "normal"
        },
        {
            id: 5,
            category: "Food",
            title: "A Taste of Excellence",
            image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
            size: "normal"
        },
        {
            id: 6,
            category: "Interiors",
            title: "The Perfect Ambience",
            image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=900&q=85",
            size: "large"
        },
        {
            id: 7,
            category: "Food",
            title: "Culinary Creativity",
            image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
            size: "normal"
        },
        {
            id: 8,
            category: "Desserts",
            title: "A Sweet Ending",
            image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
            size: "normal"
        },
        {
            id: 9,
            category: "Dining",
            title: "An Evening at ÉLÉVÉ",
            image: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=900&q=85",
            size: "normal"
        }
    ];

    const filteredImages = activeCategory === "All"
        ? images
        : images.filter((item) => item.category === activeCategory);

    const openImage = (item) => {
        setSelectedImage(item);
    };

    const closeImage = () => {
        setSelectedImage(null);
    };

    return (
        <div className="eleve-gallery">

            {/* GALLERY HERO */}

            <section className="eleve-gallery-hero">

                <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=90"
                    alt="ÉLÉVÉ restaurant atmosphere"
                />

                <div className="eleve-gallery-hero-overlay"></div>

                <div className="eleve-gallery-hero-content">

                    <span>VISUAL STORIES OF ÉLÉVÉ</span>

                    <h1>
                        Moments in
                        <br />
                        <em>Every Detail.</em>
                    </h1>

                    <p>
                        A visual journey through our cuisine,
                        atmosphere and unforgettable dining moments.
                    </p>

                    <div className="eleve-gallery-breadcrumb">
                        <a href="/">HOME</a>
                        <span>/</span>
                        <span>GALLERY</span>
                    </div>

                </div>

            </section>


            {/* GALLERY INTRO */}

            <section className="eleve-gallery-intro">

                <span className="eleve-gallery-kicker">
                    THE ÉLÉVÉ COLLECTION
                </span>

                <h2>
                    Beauty in Every
                    <br />
                    <em>Little Detail.</em>
                </h2>

                <p>
                    From the first impression to the final course,
                    discover the details that make every visit
                    a memorable experience.
                </p>

            </section>


            {/* GALLERY FILTERS */}

            <section className="eleve-gallery-section">

                <div className="eleve-gallery-top">

                    <div>
                        <span className="eleve-gallery-kicker">
                            EXPLORE OUR WORLD
                        </span>

                        <h2>
                            The <em>Gallery</em>
                        </h2>
                    </div>

                    <span className="eleve-gallery-count">
                        {filteredImages.length} PHOTOGRAPHS
                    </span>

                </div>


                <div className="eleve-gallery-filters">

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


                {/* IMAGE GRID */}

                <div className="eleve-gallery-grid">

                    {filteredImages.map((item) => (

                        <button
                            type="button"
                            className={`eleve-gallery-item ${item.size === "large" && activeCategory === "All" ? "eleve-gallery-large" : ""}`}
                            key={item.id}
                            onClick={() => openImage(item)}
                            aria-label={`View ${item.title}`}
                        >

                            <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                            />

                            <div className="eleve-gallery-item-overlay">

                                <span>{item.category.toUpperCase()}</span>

                                <h3>{item.title}</h3>

                                <div className="eleve-gallery-zoom">
                                    ↗
                                </div>

                            </div>

                        </button>

                    ))}

                </div>

            </section>


            {/* GALLERY QUOTE */}

            <section className="eleve-gallery-quote">

                <span className="eleve-gallery-quote-symbol">É</span>

                <h2>
                    Every plate has a story.
                    <br />
                    Every moment has a <em>feeling.</em>
                </h2>

                <p>EXPERIENCE THE ART OF FINE DINING</p>

            </section>


            {/* LIGHTBOX */}

            {selectedImage && (

                <div
                    className="eleve-gallery-lightbox"
                    onClick={closeImage}
                >

                    <button
                        type="button"
                        className="eleve-lightbox-close"
                        onClick={closeImage}
                        aria-label="Close image"
                    >
                        ×
                    </button>

                    <div
                        className="eleve-lightbox-content"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <img
                            src={selectedImage.image}
                            alt={selectedImage.title}
                        />

                        <div className="eleve-lightbox-caption">

                            <span>
                                {selectedImage.category.toUpperCase()}
                            </span>

                            <h3>{selectedImage.title}</h3>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Gallery;
