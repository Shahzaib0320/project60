import Image from 'next/image'
import Link from 'next/link'

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Learn Web Development with Experts
            </h1>
            <p className="text-lg mb-6">
              Enroll in our hands-on courses and start your tech career today.
            </p>
            <Link
              href="/courses"
              className="bg-white text-indigo-700 px-6 py-3 font-semibold rounded hover:bg-gray-100 transition"
            >
              View Courses
            </Link>
          </div>
          <div className="md:w-1/2">
            <Image
              src="/coding.avif"
              alt="Learning"
              width={500}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Why Learn With Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-semibold mb-2">Real Projects</h3>
              <p>Learn by building real-world apps guided by experts.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-semibold mb-2">Expert Mentors</h3>
              <p>Get guidance from professionals working in the industry.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-semibold mb-2">Career Support</h3>
              <p>Resume reviews, interview prep, and job referrals included.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
