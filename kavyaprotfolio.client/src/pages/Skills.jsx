function Skills() {
    return (
        <section className="page-section">
            <div className="page-header">
                <p>MY EXPERTISE</p>
                <h1>Technical Skills</h1>
            </div>

            <div className="skills-grid">

                <div className="skill-card">
                    <h2>Backend</h2>
                    <p>
                        C#, ASP.NET Core, .NET MVC, Web API,
                        Entity Framework Core, LINQ, REST APIs
                    </p>
                </div>

                <div className="skill-card">
                    <h2>Frontend</h2>
                    <p>
                        ReactJS, JavaScript, AJAX, JSON, HTML,
                        CSS, Bootstrap, Tailwind CSS
                    </p>
                </div>

                <div className="skill-card">
                    <h2>Database</h2>
                    <p>
                        SQL Server, Oracle, MySQL,
                        Stored Procedures, SQL Optimization
                    </p>
                </div>

                <div className="skill-card">
                    <h2>Tools</h2>
                    <p>
                        Git, GitHub, Postman, Swagger,
                        Visual Studio, VS Code
                    </p>
                </div>

            </div>
        </section>
    );
}

export default Skills;