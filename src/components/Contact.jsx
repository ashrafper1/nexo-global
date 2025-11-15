// src/components/Contact.jsx
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend, FiLinkedin, FiTwitter, FiGithub } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <section id="contact" className="brand-surface py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="badge-soft"
          >
            Let's build together
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading"
          >
            Get In Touch
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-subheading"
          >
            Have a project in mind or want to collaborate? Tell us about your goals and we’ll craft the perfect plan.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-shell"
          >
            <h3 className="text-2xl font-semibold text-brand-black mb-6">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label htmlFor="name" className="block text-sm font-medium text-brand-black/70">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-brand-soft/60 rounded-2xl bg-white/80 focus:ring-2 focus:ring-brand-deep focus:border-transparent transition-all"
                  placeholder="Your name"
                />
              </div>
              
              <div className="space-y-1">
                <label htmlFor="email" className="block text-sm font-medium text-brand-black/70">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-brand-soft/60 rounded-2xl bg-white/80 focus:ring-2 focus:ring-brand-deep focus:border-transparent transition-all"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div className="space-y-1">
                <label htmlFor="message" className="block text-sm font-medium text-brand-black/70">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-brand-soft/60 rounded-2xl bg-white/80 focus:ring-2 focus:ring-brand-deep focus:border-transparent transition-all"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <FiSend className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-brand-black">Contact Information</h3>
              <p className="text-brand-black/70">
                Have questions or want to discuss a project? We'd love to hear from you!
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-brand-soft/30 p-3 rounded-full text-brand-deep">
                  <FiMail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium text-dark blue">Email</h4>
                  <a href="mailto:info@nexo.com" className="text-brand-blue-600 hover:underline">info@nexo.com</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-brand-soft/30 p-3 rounded-full text-brand-deep">
                  <FiPhone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium text-blue">Phone</h4>
                  <a href="tel:+1234567890" className="text-brand-blue-600 hover:underline">+1 (234) 567-890</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-brand-soft/30 p-3 rounded-full text-brand-deep">
                  <FiMapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium text-brand-black">Location</h4>
                  <p className="text-brand-black/70">123 Business Street, Suite 456<br />San Francisco, CA 94107</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="font-medium text-brand-black mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="p-3 rounded-full bg-brand-soft/30 text-brand-deep hover:bg-brand-soft/50 transition-colors">
                  <FiLinkedin className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 rounded-full bg-brand-soft/30 text-brand-deep hover:bg-brand-soft/50 transition-colors">
                  <FiTwitter className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 rounded-full bg-brand-soft/30 text-brand-deep hover:bg-brand-soft/50 transition-colors">
                  <FiGithub className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;