'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  GraduationCap, 
  Building2, 
  Trophy, 
  Target,
  TrendingUp,
  Calendar,
  Star,
  ArrowRight,
  Brain,
  MapPin,
  Clock,
  Users
} from 'lucide-react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Sample data for charts
const progressData = [
  { name: 'Academic', value: 85 },
  { name: 'Personality', value: 92 },
  { name: 'Interest', value: 78 },
  { name: 'Skills', value: 88 },
];

const careerMatchData = [
  { name: 'Engineering', value: 35, color: '#3B82F6' },
  { name: 'Medical', value: 25, color: '#10B981' },
  { name: 'Business', value: 20, color: '#F59E0B' },
  { name: 'Arts', value: 20, color: '#EF4444' },
];

const quickActions = [
  {
    title: 'Take Aptitude Quiz',
    description: 'Discover your strengths and interests',
    icon: Brain,
    href: '/quiz',
    color: 'from-blue-500 to-cyan-500',
    completed: false
  },
  {
    title: 'Explore Courses',
    description: 'Find your ideal career path',
    icon: GraduationCap,
    href: '/courses',
    color: 'from-purple-500 to-pink-500',
    completed: false
  },
  {
    title: 'Find Colleges',
    description: 'Search nearby institutions',
    icon: Building2,
    href: '/colleges',
    color: 'from-green-500 to-emerald-500',
    completed: false
  },
  {
    title: 'Apply for Scholarships',
    description: 'Get financial assistance',
    icon: Trophy,
    href: '/scholarships',
    color: 'from-orange-500 to-red-500',
    completed: false
  }
];

const recentActivities = [
  {
    id: 1,
    title: 'Completed Personality Assessment',
    description: 'You showed strong analytical and creative traits',
    time: '2 hours ago',
    type: 'quiz'
  },
  {
    id: 2,
    title: 'New Scholarship Available',
    description: 'Merit-based scholarship for engineering students',
    time: '1 day ago',
    type: 'scholarship'
  },
  {
    id: 3,
    title: 'College Application Deadline',
    description: 'IIT JEE Advanced registration closes in 5 days',
    time: '2 days ago',
    type: 'deadline'
  }
];

const upcomingEvents = [
  {
    id: 1,
    title: 'Engineering Entrance Exam Registration',
    date: '2024-01-15',
    type: 'deadline',
    priority: 'high'
  },
  {
    id: 2,
    title: 'Scholarship Application Deadline',
    date: '2024-01-20',
    type: 'scholarship',
    priority: 'medium'
  },
  {
    id: 3,
    title: 'Career Counseling Session',
    date: '2024-01-25',
    type: 'event',
    priority: 'low'
  }
];

export default function Dashboard() {
  const { user } = useAuth();
  const [profileCompletion, setProfileCompletion] = useState(60);

  useEffect(() => {
    // Calculate profile completion based on user data
    if (user) {
      let completion = 20; // Base for having an account
      if (user.displayName) completion += 15;
      if (user.age) completion += 15;
      if (user.gender) completion += 10;
      if (user.class) completion += 15;
      if (user.location) completion += 10;
      if (user.academicInterests?.length) completion += 15;
      
      setProfileCompletion(completion);
    }
  }, [user]);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white p-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    Welcome back, {user?.displayName || 'Student'}! 👋
                  </h1>
                  <p className="text-blue-100 text-lg">
                    Continue your journey towards your dream career
                  </p>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className="text-right">
                    <div className="text-sm text-blue-100">Profile Completion</div>
                    <div className="text-2xl font-bold">{profileCompletion}%</div>
                    <Progress value={profileCompletion} className="w-32 mt-2" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Actions */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                          <CardContent className="p-6">
                            <div className="flex items-start space-x-4">
                              <div className={`p-3 rounded-lg bg-gradient-to-r ${action.color}`}>
                                <Icon className="h-6 w-6 text-white" />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg mb-2">{action.title}</h3>
                                <p className="text-gray-600 mb-4">{action.description}</p>
                                <Link href={action.href}>
                                  <Button size="sm" variant="outline">
                                    Get Started
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.section>

              {/* Progress Overview */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <h2 className="text-2xl font-bold mb-6">Your Progress</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Assessment Scores</CardTitle>
                      <CardDescription>Your performance across different areas</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={progressData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Career Match</CardTitle>
                      <CardDescription>Your compatibility with different fields</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                          <Pie
                            data={careerMatchData}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {careerMatchData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>
              </motion.section>

              {/* Recent Activities */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <h2 className="text-2xl font-bold mb-6">Recent Activities</h2>
                <Card>
                  <CardContent className="p-0">
                    {recentActivities.map((activity, index) => (
                      <div key={activity.id} className={`p-6 ${index !== recentActivities.length - 1 ? 'border-b' : ''}`}>
                        <div className="flex items-start space-x-4">
                          <div className="p-2 rounded-full bg-blue-100">
                            {activity.type === 'quiz' && <Brain className="h-4 w-4 text-blue-600" />}
                            {activity.type === 'scholarship' && <Trophy className="h-4 w-4 text-yellow-600" />}
                            {activity.type === 'deadline' && <Clock className="h-4 w-4 text-red-600" />}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold">{activity.title}</h3>
                            <p className="text-gray-600 text-sm">{activity.description}</p>
                            <p className="text-gray-400 text-xs mt-1">{activity.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Completion */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Complete Your Profile</CardTitle>
                    <CardDescription>
                      {profileCompletion < 100 
                        ? 'Add more details to get better recommendations'
                        : 'Your profile is complete!'
                      }
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Progress</span>
                        <span className="text-sm font-semibold">{profileCompletion}%</span>
                      </div>
                      <Progress value={profileCompletion} />
                      {profileCompletion < 100 && (
                        <Link href="/profile">
                          <Button size="sm" className="w-full">
                            Complete Profile
                          </Button>
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Upcoming Events */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Upcoming Events
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          event.priority === 'high' ? 'bg-red-500' :
                          event.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`} />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{event.title}</h4>
                          <p className="text-xs text-gray-500">{event.date}</p>
                        </div>
                      </div>
                    ))}
                    <Link href="/timeline">
                      <Button variant="outline" size="sm" className="w-full">
                        View All Events
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Colleges Bookmarked</span>
                      <Badge variant="secondary">5</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Scholarships Applied</span>
                      <Badge variant="secondary">3</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Career Paths Explored</span>
                      <Badge variant="secondary">8</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Quiz Completion</span>
                      <Badge variant="secondary">75%</Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}