// import React from 'react';
// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import './Services.css';

// // Import different images for each service
// import fullHomeImage from '../assets/videos/fullhome.mp4';
// import renovationImage from '../assets/videos/renovation.mp4';
// import consultationImage from '../assets/videos/consultation.mp4';
// import kitchenVideo from '../assets/videos/kitchen.mp4';
// import { video } from 'framer-motion/client';

// const Services = () => {
//   const [ref, inView] = useInView({
//     triggerOnce: true,
//     threshold: 0.2,
//   });

//   const services = [
//     {
//       title: 'Full Home Interior',
//       description: 'Complete interior design solutions for your entire home, from concept to completion with personalized attention to every detail.',
//       video: fullHomeImage,
//     },
//     {
//       title: 'Kitchen Design',
//       description: 'Modern, functional kitchen designs that blend style with practicality, featuring premium materials and smart storage solutions.',
//       video: kitchenVideo,
//     },
//     {
//       title: 'Renovation',
//       description: 'Transform your existing space with our renovation services, breathing new life into tired interiors with fresh, contemporary designs.',
//       video: renovationImage,
//     },
//     {
//       title: 'Consultation',
//       description: 'Professional design consultation services to help you make informed decisions about your interior design project and vision.',
//       video: consultationImage,
//     }
//   ];

//   const additionalServices = [
//     {
//       title: 'Design Consultation',
//       description: 'Professional advice to align your vision with functional and aesthetic design goals.',
//     },
//     {
//       title: 'Design Planning',
//       description: 'Strategic layout and material selection to ensure cohesive, efficient space design.',
//     },
//     {
//       title: 'Project Management',
//       description: 'End-to-end coordination ensuring timely, budget-friendly, and quality project execution.',
//     },
//     {
//       title: 'Turnkey Interiors',
//       description: 'Complete interior solutions from concept to completion, ready for immediate use.',
//     }
//   ];

//   return (
//     <section id="services" className="services-section">
//       <div className="services-container">
//         <motion.div
//           ref={ref}
//           initial={{ opacity: 0, y: 50 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="services-header"
//         >
//           <h2 className="services-title">
//             Comprehensive Interior Design Services
//           </h2>
//           <div className="services-divider"></div>
//           <p className="services-description">
//             From complete home makeovers to specialized room designs, we offer a full range 
//             of interior design services tailored to your unique needs and style preferences.
//           </p>
//         </motion.div>

//         <div className="services-grid">
//           {services.map((service, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 50 }}
//               animate={inView ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               whileHover={{ y: -10 }}
//               className="service-card"
//             >
//               <div className="service-card-image">
//                 {service.video ? (
//                   <video 
//                     className="service-card-video"
//                     autoPlay
//                     muted
//                     loop
//                     playsInline
//                   >
//                     <source src={service.video} type="video/mp4" />
//                     Your browser does not support the video tag.
//                   </video>
//                 ) : (
//                   <img 
//                     src={service.image}
//                     alt={service.title}
//                   />
//                 )}
//                 <div className="service-card-overlay"></div>
//                 <div className="service-card-icon">
//                   <span>{service.icon}</span>
//                 </div>
//               </div>
//               <div className="service-card-content">
//                 <h3 className="service-card-title">
//                   {service.title}
//                 </h3>
//                 <p className="service-card-description">
//                   {service.description}
//                 </p>
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="service-card-button"
//                 >
//                   Learn More →
//                 </motion.button>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8, delay: 0.4 }}
//           className="additional-services"
//         >
//           <div className="additional-services-header">
//             <h3 className="additional-services-title">
//               Additional Services
//             </h3>
//             <p className="additional-services-description">
//               Supporting services to ensure your interior design project is executed 
//               flawlessly from start to finish.
//             </p>
//           </div>

//           <div className="additional-services-grid">
//             {additionalServices.map((service, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={inView ? { opacity: 1, scale: 1 } : {}}
//                 transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
//                 whileHover={{ scale: 1.05 }}
//                 className="additional-service-card"
//               >
//                 <div className="additional-service-icon">{service.icon}</div>
//                 <h4 className="additional-service-title">
//                   {service.title}
//                 </h4>
//                 <p className="additional-service-description">
//                   {service.description}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Services;


import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import './Services.css';

// Import different videos for each service
import fullHomeVideo from '../assets/videos/fullhome.mp4';
import renovationVideo from '../assets/videos/renovation.mp4';
import consultationVideo from '../assets/videos/consultation.mp4';
import kitchenVideo from '../assets/videos/kitchen.mp4';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const navigate = useNavigate();

  const services = [
    {
      id: 'full-home-interior',
      title: 'Full Home Interior',
      description: 'Complete interior design solutions for your entire home, from concept to completion with personalized attention to every detail.',
      video: fullHomeVideo,
    },
    {
      id: 'kitchen-design',
      title: 'Kitchen Design',
      description: 'Modern, functional kitchen designs that blend style with practicality, featuring premium materials and smart storage solutions.',
      video: kitchenVideo,
    },
    {
      id: 'renovation',
      title: 'Renovation',
      description: 'Transform your existing space with our renovation services, breathing new life into tired interiors with fresh, contemporary designs.',
      video: renovationVideo,
    },
    {
      id: 'consultation',
      title: 'Consultation',
      description: 'Professional design consultation services to help you make informed decisions about your interior design project and vision.',
      video: consultationVideo,
    }
  ];

  const additionalServices = [
    {
      id: 'design-consultation',
      title: 'Design Consultation',
      description: 'Professional advice to align your vision with functional and aesthetic design goals.',
    },
    {
      id: 'design-planning',
      title: 'Design Planning',
      description: 'Strategic layout and material selection to ensure cohesive, efficient space design.',
    },
    {
      id: 'project-management',
      title: 'Project Management',
      description: 'End-to-end coordination ensuring timely, budget-friendly, and quality project execution.',
    },
    {
      id: 'turnkey-interiors',
      title: 'Turnkey Interiors',
      description: 'Complete interior solutions from concept to completion, ready for immediate use.',
    }
  ];

  const handleLearnMore = (serviceId) => {
    navigate(`/services/${serviceId}`);
  };

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="services-header"
        >
          <h2 className="services-title">
            Comprehensive Interior Design Services
          </h2>
          <div className="services-divider"></div>
          <p className="services-description">
            From complete home makeovers to specialized room designs, we offer a full range 
            of interior design services tailored to your unique needs and style preferences.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="service-card"
            >
              <div className="service-card-image">
                {service.video ? (
                  <video 
                    className="service-card-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src={service.video} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <img 
                    src={service.image}
                    alt={service.title}
                  />
                )}
                <div className="service-card-overlay"></div>
                <div className="service-card-icon">
                  <span>{service.icon}</span>
                </div>
              </div>
              <div className="service-card-content">
                <h3 className="service-card-title">
                  {service.title}
                </h3>
                <p className="service-card-description">
                  {service.description}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="service-card-button"
                  onClick={() => handleLearnMore(service.id)}
                >
                  Learn More →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="additional-services"
        >
          <div className="additional-services-header">
            <h3 className="additional-services-title">
              Additional Services
            </h3>
            <p className="additional-services-description">
              Supporting services to ensure your interior design project is executed 
              flawlessly from start to finish.
            </p>
          </div>

          <div className="additional-services-grid">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="additional-service-card"
                onClick={() => handleLearnMore(service.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="additional-service-icon">{service.icon}</div>
                <h4 className="additional-service-title">
                  {service.title}
                </h4>
                <p className="additional-service-description">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
