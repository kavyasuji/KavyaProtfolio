function About() {
    return (
        <section className="page-section">

            <div className="page-header">
                <p>ABOUT ME</p>
                <h1>About Me</h1>
            </div>

            <div className="about-layout">

                <div className="about-text">

                    <h2>Full Stack Developer</h2>

                    <p>
                        Adaptable Full Stack Developer experienced in
                        .NET technologies, ASP.NET Core, MVC, Web API,
                        ReactJS and database management.
                    </p>

                    <p>
                        Experienced in developing and maintaining
                        enterprise and banking applications, with a
                        strong focus on secure, scalable and reliable
                        software solutions.
                    </p>

                    <p>
                        Experienced in banking workflows, account-level
                        automation, business validation rules, API
                        integration, production support and database
                        performance optimization.
                    </p>

                    <p>
                        Worked on banking applications including
                        Relationship Management, Customer Account
                        Blocking and Gold Rate Updation systems.
                    </p>

                </div>


                <div className="technology-card">

                    <h3>Technical Skills</h3>

                    <div className="technology-list">

                        <span>C#</span>
                        <span>.NET Core</span>
                        <span>.NET MVC</span>
                        <span>ASP.NET Core</span>
                        <span>REST API</span>
                        <span>Entity Framework</span>
                        <span>EF Core</span>
                        <span>LINQ</span>
                        <span>VB.NET</span>
                        <span>ReactJS</span>
                        <span>JavaScript</span>
                        <span>AJAX / JSON</span>
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>Bootstrap</span>
                        <span>SQL Server</span>
                        <span>MySQL</span>
                        <span>Oracle</span>
                        <span>Git / GitHub</span>
                        <span>Postman</span>
                        <span>Swagger</span>

                    </div>

                </div>

            </div>


            {/* EDUCATION */}

            <div className="education-section">

                <div className="section-subtitle">
                    EDUCATION
                </div>

                <div className="education-list">

                    <div className="education-item">

                        <div className="education-year">
                            2015 — 2018
                        </div>

                        <div className="education-content">
                            <h2>
                                Master of Computer Application
                            </h2>

                            <p>
                                MCA
                            </p>

                            <span>
                                Indira Gandhi National Open University
                            </span>
                        </div>

                    </div>


                    <div className="education-item">

                        <div className="education-year">
                            2011 — 2014
                        </div>

                        <div className="education-content">
                            <h2>
                                Bachelor of Computer Application
                            </h2>

                            <p>
                                BCA
                            </p>

                            <span>
                                Annamalai University
                            </span>
                        </div>

                    </div>


                    <div className="education-item">

                        <div className="education-year">
                            2008 — 2010
                        </div>

                        <div className="education-content">
                            <h2>
                                Plus Two
                            </h2>

                            <p>
                                Kerala State Board
                            </p>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default About;