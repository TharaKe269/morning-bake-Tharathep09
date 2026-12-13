import MainLayout from '../layouts/MainLayout'

function Home() {
  return (
    <MainLayout>
      <section className="mt-8 text-center">
        <h2 className="text-2xl font-bold text-amber-900">
          Welcome to Morning bake
        </h2>
        <img
        src="/images/home.jpeg"
        alt="Morning Bake Bakery"
        className="w-full max-w-3xl mx-auto mt-8 rounded-xl shadow-lg"
        />
        <p className="text-amber-900">Morning Bake — Freshly Baked Every Day</p>
        <button className="mt-6 rounded-lg bg-amber-700 px-6 py-3 text-white hover:bg-amber-800">
         View Products
        </button>
      </section>

    </MainLayout>
  )
}

export default Home