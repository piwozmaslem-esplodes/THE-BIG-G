
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home">

            <section className="hero">
                <div className="hero-text">
                    <p className="hero-label">
                        KNOWLEDGE IS POWER
                    </p>

                    <h1>Welcome to THE BIG G</h1>

                    <p>
                        Challenge your mind, explore new subjects
                        and discover how much you really know.
                    </p>

                    <Link to="/courses" className="start-button">
                        Explore courses →
                    </Link>
                </div>

                <div className="hero-image">
                    <img
                        src="/smart.jpeg"
                        alt="A beautiful library full of books"
                    />
                </div>
            </section>

            <section className="quote-section">
                <p className="section-label">FOOD FOR THOUGHT</p>

                <div className="quotes-container">
                    <div className="quote-card">
                        <h2>
                            "The only true wisdom is in knowing
                            you know nothing."
                        </h2>
                        <p className="quote-author">— Socrates</p>
                    </div>

                    <div className="quote-card">
                        <h2>"Knowledge is power."</h2>
                        <p className="quote-author">— Francis Bacon</p>
                    </div>

                    <div className="quote-card">
                        <h2>
                            "The important thing is to never stop questioning."
                        </h2>
                        <p className="quote-author">— Albert Einstein</p>
                    </div>
                </div>
            </section>

            <section className="definition-section">
                <div>
                    <p className="section-label">WORD OF THE DAY</p>

                    <h2>Knowledge</h2>

                    <p className="definition-type">
                        noun /ˈnɒlɪdʒ/
                    </p>
                </div>

                <p className="definition">
                    The theoretical or practical understanding
                    of a subject, acquired through experience,
                    education and learning.
                </p>
            </section>

            <section className="home-info">
                <p className="section-label">YOUR JOURNEY STARTS HERE</p>

                <h2>How does it work?</h2>

                <div className="info-cards">
                    <div className="info-card">
                        <span>01</span>
                        <h3>Choose a course</h3>
                        <p>
                            Select a subject that interests you.
                        </p>
                    </div>

                    <div className="info-card">
                        <span>02</span>
                        <h3>Take a quiz</h3>
                        <p>
                            Answer questions and test your knowledge.
                        </p>
                    </div>

                    <div className="info-card">
                        <span>03</span>
                        <h3>Learn something new</h3>
                        <p>
                            Discover what you know and what you can improve.
                        </p>
                    </div>
                </div>
            </section>

        </div>
    );
}

export default Home;
