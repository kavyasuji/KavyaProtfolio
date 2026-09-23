function Contact() {
    return (
        <section className="page-section contact-page">

            <div className="page-header">
                <p>GET IN TOUCH</p>
                <h1>Let's Connect</h1>
            </div>

            <div className="contact-content">

                <p className="contact-intro">
                    I am open to Full Stack Developer, .NET Developer
                    and Software Developer opportunities in the UAE.
                </p>

                <div className="contact-details">

                    <a href="mailto:kavya.vs2@gmail.com">
                        kavya.vs2@gmail.com
                    </a>

                    <span>
                        +971 54 737 4919
                    </span>

                    <span>
                        Abu Dhabi, UAE
                    </span>

                </div>

                <div className="contact-buttons">

                    <a
                        href="https://www.linkedin.com/in/kavya-vs-367a6311/"
                        target="_blank"
                        rel="noreferrer"
                        className="primary-button"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="mailto:kavya.vs2@gmail.com"
                        className="secondary-button"
                    >
                        Email Me
                    </a>

                </div>

            </div>

        </section>
    );
}

export default Contact;