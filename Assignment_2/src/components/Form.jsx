
import { useState } from "react";

function Form() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();

        if (!name || !email || !message) {
            alert("Please fill all fields!");
            return;
        }

        setSubmitted(true);
    }

    return (
        <div className="form-container">
            <h2>Contact Me</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <textarea
                    placeholder="Your Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />

                <button type="submit" className="btn">
                    Submit
                </button>
            </form>

            {submitted && (
                <p className="success">
                    Thank you, {name}! Your message is ready.
                </p>
            )}
        </div>
    );
}

export default Form;
