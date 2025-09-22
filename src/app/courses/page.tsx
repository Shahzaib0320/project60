const courses = [
  {
    title: 'Frontend Development Bootcamp',
    description: 'Master HTML, CSS, JavaScript, React & Next.js.',
  },
  {
    title: 'Backend Development with Node.js',
    description: 'Learn Express, MongoDB, APIs, and deployment.',
  },
  {
    title: 'Fullstack Web Development',
    description: 'Become a fullstack engineer from scratch.',
  },
]

const Courses = () => {
  return (
    <div className="max-w-4xl mx-auto py-20 px-4">
      <h2 className="text-4xl font-bold text-center mb-10">Available Courses</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {courses.map((course, i) => (
          <div key={i} className="bg-white border rounded-lg p-6 shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
            <p className="text-gray-600">{course.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Courses
