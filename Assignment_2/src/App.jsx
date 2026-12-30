
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

import { useState } from "react";
import "./App.css";

function App() {

    const [count, setCount] = useState(0);

    const projects = [
        {
            title: "TrustLens",
            description: "A cybersecurity risk assessment solution.",
            technology: "AI | Cybersecurity"
        },
        {
            title: "EduQuest Rural",
            description: "An interactive STEM learning application.",
            technology: "React Native | TypeScript"
        },
        {
            title: "Neuro BioRock",
            description: "AI and IoT for coral reef conservation.",
            technology: "AI | IoT"
        }
    ];

    const links = [
        { name: "Home", url: "#home" },
        { name: "Projects", url: "#projects" },
        { name: "Contact", url: "#contact" }
    ];

    function handleClick() {
        setCount(count + 1);
    }

    return (
        <>
            <Header title="My Portfolio" links={links} />

            <section id="home" className="hero">
                <h1>Hello, I'm Abdulmannan Ansari</h1>
                <p>Electronics and Computer Science Engineering Student</p>

                <Button
                    text="Click Me"
                    onClick={handleClick}
                />

                <p>Button clicked: {count} times</p>
            </section>

            <section id="projects" className="projects">
                <h2>My Projects</h2>

                <div className="card-container">
                    {projects.map((project, index) => (
                        <Card
                            key={index}
                            title={project.title}
                            description={project.description}
                            technology={project.technology}
                        />
                    ))}
                </div>
            </section>

            <section id="contact">
                <Form />
            </section>

            <Footer
                name="Abdulmannan Ansari"
                year={2026}
            />
        </>
    );
}

export default App;
