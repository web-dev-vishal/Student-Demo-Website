const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Course = require('./models/Course');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/educational_website')
.then(() => {
  console.log('Connected to MongoDB');
  seedData();
})
.catch(err => console.log(err));

async function seedData() {
  try {
    // Clear existing data
    await Course.deleteMany({});
    await User.deleteMany({});

    // Create instructor with hashed password
    const hashedPassword = await bcrypt.hash('password123', 12);
    const instructor = new User({
      name: 'John Doe',
      email: 'instructor@example.com',
      password: hashedPassword,
      role: 'instructor'
    });
    await instructor.save();

    // Create sample courses
    const courses = [
      {
        title: 'Introduction to React',
        description: 'Learn the fundamentals of React including components, state, and props. This comprehensive course will take you from zero to building your first React applications.',
        instructor: instructor._id,
        category: 'programming',
        level: 'beginner',
        duration: 20,
        price: 49.99,
        lessons: [
          {
            title: 'Setting up your React environment',
            content: 'Learn how to install and set up React development environment',
            duration: 1,
            order: 1
          },
          {
            title: 'Understanding React Components',
            content: 'Deep dive into React components and their lifecycle',
            duration: 2,
            order: 2
          },
          {
            title: 'Working with State and Props',
            content: 'Master state management in React applications',
            duration: 3,
            order: 3
          }
        ]
      },
      {
        title: 'Advanced JavaScript Concepts',
        description: 'Master advanced JavaScript concepts including closures, prototypes, and async programming. Perfect for developers looking to deepen their JavaScript knowledge.',
        instructor: instructor._id,
        category: 'programming',
        level: 'advanced',
        duration: 15,
        price: 79.99,
        lessons: [
          {
            title: 'Closures and Scope',
            content: 'Understanding closures and lexical scope in JavaScript',
            duration: 2,
            order: 1
          },
          {
            title: 'Prototypes and Inheritance',
            content: 'Learn how JavaScript prototypes work',
            duration: 3,
            order: 2
          }
        ]
      },
      {
        title: 'UI/UX Design Fundamentals',
        description: 'Learn the principles of good design and user experience. This course covers color theory, typography, layout, and more.',
        instructor: instructor._id,
        category: 'design',
        level: 'beginner',
        duration: 25,
        price: 0,
        lessons: [
          {
            title: 'Introduction to Design Thinking',
            content: 'Understanding the design thinking process',
            duration: 2,
            order: 1
          },
          {
            title: 'Color Theory and Application',
            content: 'Learn how to use colors effectively in design',
            duration: 3,
            order: 2
          }
        ]
      },
      {
        title: 'Business Analytics',
        description: 'Learn how to analyze business data and make informed decisions. This course covers statistical analysis, data visualization, and business intelligence.',
        instructor: instructor._id,
        category: 'business',
        level: 'intermediate',
        duration: 30,
        price: 99.99,
        lessons: [
          {
            title: 'Introduction to Business Analytics',
            content: 'Overview of business analytics and its importance',
            duration: 2,
            order: 1
          },
          {
            title: 'Statistical Analysis Methods',
            content: 'Common statistical methods for business data',
            duration: 4,
            order: 2
          }
        ]
      },
      {
        title: 'Calculus I',
        description: 'Master differential and integral calculus. This course covers limits, derivatives, integrals, and their applications.',
        instructor: instructor._id,
        category: 'mathematics',
        level: 'intermediate',
        duration: 40,
        price: 69.99,
        lessons: [
          {
            title: 'Limits and Continuity',
            content: 'Understanding limits and continuity in calculus',
            duration: 3,
            order: 1
          },
          {
            title: 'Derivatives and Applications',
            content: 'Learn how to calculate and apply derivatives',
            duration: 5,
            order: 2
          }
        ]
      }
    ];

    await Course.insertMany(courses);

    console.log('Sample data created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error creating sample data:', error);
    process.exit(1);
  }
}