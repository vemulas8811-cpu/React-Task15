import { useRef } from "react";
import "../styles/Contact.css";

const Contact = () => {
  const nameRef = useRef();
  const messageRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = nameRef.current.value;
    const message = messageRef.current.value;

    if (name && message) {
      alert(`Message sent by ${name}`);

      nameRef.current.value = "";
      messageRef.current.value = "";
    }
  };

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Your Name" ref={nameRef} />

        <textarea placeholder="Your Message" ref={messageRef}></textarea>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
