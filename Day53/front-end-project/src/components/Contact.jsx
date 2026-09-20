import { FaEnvelope, FaMapMarkedAlt, FaPhone } from "react-icons/fa";

const Contact = () => {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen py-12 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/8439002/pexels-photo-8439002.jpeg')",
      }}
    >
      <div className="bg-white p-8 shadow-lg rounded-lg p-8 w-full max-w-lg">
        <h1 className="text-4xl font-bold text-center mb-6">Contact us</h1>
        <p className="text-center mb-6">
          We'd love to hear from you! Please fill the form below to get in touch
          with us.
        </p>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            className="border border-gray-300 rounded-lg p-2"
          />
          <input
            type="email"
            placeholder="Email"
            className="border border-gray-300 rounded-lg p-2"
          />
          <textarea
            placeholder="Message"
            className="border border-gray-300 rounded-lg p-2"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-500 text-white rounded-lg p-2"
          >
            Send
          </button>
        </form>

        <div className="mt-8 text-center">
          <h2 className="text-xl font-bold mb-4">Contact Information</h2>
          <div className="flex flex-row items-center justify-center space-y-2 mt-4">
            <FaPhone className="text-blue-500 mr-2" />
            <p className="text-gray-600">123-456-7890</p>
          </div>
          <div className="flex flex-row items-center justify-center space-y-2 mt-4">
            <FaEnvelope className="text-blue-500 mr-2" />
            <p className="text-gray-600">[EMAIL_ADDRESS]</p>
          </div>
          <div className="flex flex-row items-center justify-center space-y-2 mt-4">
            <FaMapMarkedAlt className="text-blue-500 mr-2" />
            <p className="text-gray-600">123 Main St, Anytown, USA</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
