// src/components/About.jsx
import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiCode, FiGlobe } from 'react-icons/fi';

const About = () => {
  const stats = [
    { value: '5+', label: 'Years Experience', icon: <FiAward className="w-8 h-8" /> },
    { value: '50+', label: 'Projects Completed', icon: <FiCode className="w-8 h-8" /> },
    { value: '40+', label: 'Happy Clients', icon: <FiUsers className="w-8 h-8" /> },
    { value: '10+', label: 'Countries Served', icon: <FiGlobe className="w-8 h-8" /> }
  ];

  return (
    <section id="about" className="brand-surface py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            About Us
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl text-blue-600 max-w-3xl mx-auto"
          >
            Crafting digital experiences that inspire and deliver results
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900">Who We Are</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              We are a team of passionate developers, designers, and strategists dedicated to creating exceptional digital experiences. 
              Our mission is to help businesses thrive in the digital world through innovative solutions and cutting-edge technology.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With years of experience in the industry, we've helped numerous clients transform their ideas into successful digital products. 
              We believe in building long-term relationships with our clients by delivering outstanding results and exceptional service.
            </p>
            
            <div className="pt-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all inline-flex items-center space-x-2">
                <span>Learn More</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-md text-center"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                  {stat.icon}
                </div>
                <h4 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h4>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="mt-20 pt-12 border-t border-gray-200">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Our Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Innovation",
                  description: "We stay ahead of the curve with the latest technologies and creative solutions."
                },
                {
                  title: "Excellence",
                  description: "We're committed to delivering the highest quality in everything we do."
                },
                {
                  title: "Integrity",
                  description: "We believe in transparency, honesty, and building trust with our clients."
                }
              ].map((value, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;