import React from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaBullseye, FaHeart } from 'react-icons/fa';
import TeamCard from '../components/cards/TeamCard';
import { team } from '../data/dummyData';

/**
 * About Us Page Component
 * Information about the organization, vision, mission, and team
 */
const About = () => {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="heading-xl mb-6">About Sewa Warud Region</h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Building bridges between talent and opportunity since our inception,
              empowering the next generation of leaders.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg text-center mb-8 text-text-primary"
            >
              Our Story
            </motion.h2>
            <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Sewa Warud Region was born from a simple yet powerful observation: countless talented students
                in our community were unable to reach their full potential due to lack of proper guidance and
                financial constraints.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Our founders, a group of educators and professionals from Warud, recognized that potential alone
                isn't enough—students need guidance, resources, and most importantly, someone who believes in them.
                This realization drove us to create an organization that not only provides academic support but also
                addresses the holistic development of each student.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Today, Sewa Warud Region operates multiple programs ranging from career counseling and skill development
                workshops to family support sessions and scholarship assistance. Our success is measured not in numbers
                alone, but in the transformed lives of students who now pursue their dreams with confidence and clarity.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="section-padding bg-accent-gray">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-card text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary text-white rounded-full text-2xl mb-4">
                <FaEye />
              </div>
              <h3 className="heading-sm mb-4 text-text-primary">Our Vision</h3>
              <p className="text-text-secondary leading-relaxed">
                A community where every student, regardless of their financial background, has equal access
                to quality guidance and resources to achieve their educational and career aspirations.
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-xl shadow-card text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary text-white rounded-full text-2xl mb-4">
                <FaBullseye />
              </div>
              <h3 className="heading-sm mb-4 text-text-primary">Our Mission</h3>
              <p className="text-text-secondary leading-relaxed">
                To empower high-potential students through comprehensive guidance programs, mentorship,
                and resource support, enabling them to overcome barriers and realize their full potential.
              </p>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white p-8 rounded-xl shadow-card text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary text-white rounded-full text-2xl mb-4">
                <FaHeart />
              </div>
              <h3 className="heading-sm mb-4 text-text-primary">Our Values</h3>
              <p className="text-text-secondary leading-relaxed">
                Compassion, integrity, excellence, inclusivity, and empowerment guide everything we do.
                We believe in treating every student with dignity and respect.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg text-text-primary mb-4"
            >
              Meet Our Team
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-text-secondary max-w-2xl mx-auto"
            >
              Dedicated professionals and passionate volunteers working together to make education accessible for all.
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg mb-6"
            >
              Our Impact
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg mb-8 text-white/90 leading-relaxed"
            >
              Over the years, we've witnessed remarkable transformations. Students who once struggled with
              direction now confidently pursue their goals. Families that felt overwhelmed by educational
              decisions now have the knowledge and support they need. Our community has become a network
              of mentors, supporters, and success stories—all working together to create opportunities
              for the next generation.
            </motion.p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
