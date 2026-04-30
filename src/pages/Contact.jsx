import { useRef } from "react";
import "../styles/Contact.css";

const Contact = () => {
  const nameRef = useRef();
  const emailRef = useRef();
  const messageRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const message = messageRef.current.value;

    if (name && email && message) {
      alert(`Message sent by ${name} (${email})`);

      nameRef.current.value = "";
      emailRef.current.value = "";
      messageRef.current.value = "";
    }
  };

  return (
    <div className="contact-container">
      <div className="contact-card">
        <h1>Contact Us</h1>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" ref={nameRef} />
          <input type="email" placeholder="Your Email" ref={emailRef} />
          <textarea placeholder="Your Message" ref={messageRef}></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
