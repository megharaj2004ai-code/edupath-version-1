'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  Users, 
  Heart, 
  Award,
  BookOpen,
  TrendingUp,
  Shield,
  Globe,
  Lightbulb,
  Star,
  CheckCircle,
  ArrowRight,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const features = [
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: 'Personalized Guidance',
      description: 'AI-powered recommendations tailored to your interests, skills, and career goals.'
    },
    {
      icon: <BookOpen className="h-8 w-8 text-green-600" />,
      title: 'Comprehensive Resources',
      description: 'Access to courses, colleges, scholarships, and career information in one place.'
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      title: 'Expert Support',
      description: 'Guidance from education counselors and industry professionals.'
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-orange-600" />,
      title: 'Progress Tracking',
      description: 'Monitor your academic and career journey with detailed analytics.'
    },
    {
      icon: <Shield className="h-8 w-8 text-red-600" />,
      title: 'Trusted Information',
      description: 'Verified and up-to-date information from reliable sources.'
    },
    {
      icon: <Globe className="h-8 w-8 text-indigo-600" />,
      title: 'Accessible Anywhere',
      description: 'Access your career guidance platform from any device, anywhere.'
    }
  ];

  const stats = [
    { label: 'Students Helped', value: '50,000+', icon: <Users className="h-6 w-6" /> },
    { label: 'Colleges Listed', value: '10,000+', icon: <BookOpen className="h-6 w-6" /> },
    { label: 'Scholarships', value: '5,000+', icon: <Award className="h-6 w-6" /> },
    { label: 'Success Rate', value: '95%', icon: <Star className="h-6 w-6" /> }
  ];

  const team = [
    {
      name: 'Dr. Priya Sharma',
      role: 'Education Counselor',
      experience: '15+ years',
      specialization: 'Career Guidance & Academic Planning'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Technology Lead',
      experience: '12+ years',
      specialization: 'EdTech Solutions & AI/ML'
    },
    {
      name: 'Anita Patel',
      role: 'Content Specialist',
      experience: '10+ years',
      specialization: 'Educational Content & Research'
    },
    {
      name: 'Vikram Singh',
      role: 'Student Success Manager',
      experience: '8+ years',
      specialization: 'Student Support & Mentoring'
    }
  ];

  const timeline = [
    {
      year: '2020',
      title: 'Founded',
      description: 'EduPath Pro was founded with a mission to democratize career guidance.'
    },
    {
      year: '2021',
      title: 'Platform Launch',
      description: 'Launched our first version with basic college and course recommendations.'
    },
    {
      year: '2022',
      title: 'AI Integration',
      description: 'Integrated AI-powered recommendation engine for personalized guidance.'
    },
    {
      year: '2023',
      title: 'Scholarship Portal',
      description: 'Added comprehensive scholarship database and application tracking.'
    },
    {
      year: '2024',
      title: 'Mobile App',
      description: 'Launched mobile applications for iOS and Android platforms.'
    },
    {
      year: '2025',
      title: 'Future Ready',
      description: 'Expanding with advanced analytics and career pathway mapping.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <Heart className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About EduPath Pro
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to empower every student with personalized career guidance, 
            comprehensive educational resources, and the tools they need to build a successful future.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <Target className="h-6 w-6 mr-3 text-blue-600" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                To democratize access to quality career guidance and educational resources, 
                ensuring every student can make informed decisions about their future, 
                regardless of their background or location.
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <Lightbulb className="h-6 w-6 mr-3 text-purple-600" />
                Our Vision
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                To become India's leading platform for career guidance and educational planning, 
                where every student has access to personalized, AI-powered recommendations 
                and expert mentorship.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-white mb-2 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Choose EduPath Pro?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="mb-4">{feature.icon}</div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1 md:w-1/2">
                    <Card className={`ml-12 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                            {item.year}
                          </Badge>
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Users className="h-10 w-10 text-white" />
                    </div>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <CardDescription className="text-blue-600 font-medium">
                      {member.role}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="outline" className="mb-2">
                      {member.experience}
                    </Badge>
                    <p className="text-sm text-gray-600">{member.specialization}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Have questions about your career path? Need help with college selection? 
              Our team is here to support you every step of the way.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <Mail className="h-8 w-8 text-blue-400 mb-3" />
              <h3 className="font-semibold mb-1">Email Us</h3>
              <p className="text-gray-300">support@edupathpro.com</p>
            </div>
            <div className="flex flex-col items-center">
              <Phone className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-1">Call Us</h3>
              <p className="text-gray-300">+91-800-123-4567</p>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="h-8 w-8 text-red-400 mb-3" />
              <h3 className="font-semibold mb-1">Visit Us</h3>
              <p className="text-gray-300">New Delhi, India</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}