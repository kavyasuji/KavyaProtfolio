import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="home-page">

            <div className="home-content">

                <p className="home-intro">
                    Hello, I'm
                </p>

                <h1>
                    Kavya Sujith
                </h1>

                <h2>
                    Full Stack Developer
                </h2>

                <div className="home-line"></div>

                <p className="home-stack">
                    .NET &nbsp;•&nbsp; ReactJS &nbsp;•&nbsp; SQL
                </p>

                <div className="home-buttons">

                    <Link
                        to="/projects"
                        className="primary-button"
                    >
                        View My Work
                    </Link>

                    <Link
                        to="/contact"
                        className="secondary-button"
                    >
                        Get In Touch
                    </Link>

                </div>

            </div>

        </section>
    );
}

export default Home;