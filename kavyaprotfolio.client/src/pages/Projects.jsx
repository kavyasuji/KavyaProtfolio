function Projects() {
    return (
        <section className="page-section">

            <div className="page-header">
                <p>MY WORK</p>
                <h1>Projects</h1>
            </div>

            <div className="projects-grid">


                {/* NEEHARAM */}

                <div className="project-card featured">

                    <div className="project-top">

                        <span className="project-number">
                            01
                        </span>

                        <span className="project-status">
                            Portfolio Project
                        </span>

                    </div>

                    <h2>
                        NEEHARAM
                    </h2>

                    <p>
                        Full-stack imitation jewellery e-commerce
                        application developed as a personal portfolio
                        project. The application provides product
                        browsing, category filtering, cart management
                        and a responsive user interface.
                    </p>

                    <div className="project-tech">
                        ReactJS · ASP.NET Core Web API · SQL Server
                    </div>

                    <a
                        href="https://github.com/kavyasuji/ReactApplication_Neeharam"
                        target="_blank"
                        rel="noreferrer"
                    >
                        View on GitHub →
                    </a>

                </div>


                {/* DHAN RM */}

                <div className="project-card">

                    <div className="project-number">
                        02
                    </div>

                    <h2>
                        DHAN RM
                    </h2>

                    <p>
                        Relationship Management System developed for
                        Dhanlaxmi Bank to support branch-level and
                        regional office operations.
                    </p>

                    <p>
                        Implemented workflow-based processes for
                        customer onboarding, relationship tracking and
                        approval flows.
                    </p>

                    <div className="project-tech">
                        ASP.NET Core MVC · C# · Oracle · EF Core ·
                        Stored Procedures
                    </div>

                </div>


                {/* ACCOUNT BLOCKING */}

                <div className="project-card">

                    <div className="project-number">
                        03
                    </div>

                    <h2>
                        Customer Account Blocking System
                    </h2>

                    <p>
                        Internal API module developed to automatically
                        block customer accounts when welcome letters
                        were undelivered.
                    </p>

                    <p>
                        Implemented validation, exception handling,
                        logging and bulk processing for secure
                        customer record management.
                    </p>

                    <div className="project-tech">
                        C# · REST API · SQL · Banking
                    </div>

                </div>


                {/* GOLD RATE */}

                <div className="project-card">

                    <div className="project-number">
                        04
                    </div>

                    <h2>
                        Gold Rate Updation System
                    </h2>

                    <p>
                        Centralized gold rate updation system used
                        across Dhanlaxmi Bank branches in India.
                    </p>

                    <p>
                        Worked on scheduled rate updates, data
                        consistency, system maintenance and
                        production issue resolution.
                    </p>

                    <div className="project-tech">
                        .NET · SQL · Banking
                    </div>

                </div>


                {/* WORLD STAR */}

                <div className="project-card">

                    <div className="project-number">
                        05
                    </div>

                    <h2>
                        World Star ERP
                    </h2>

                    <p>
                        ERP application developed for a Dubai-based
                        manpower consultancy.
                    </p>

                    <p>
                        Contributed to employee management, client
                        handling, operational workflows, bug fixes
                        and production support.
                    </p>

                    <div className="project-tech">
                        ERP · .NET · SQL
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Projects;