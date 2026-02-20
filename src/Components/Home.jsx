import React from 'react'

function Home({ setCategory }) {

  const categories = [
    "general",
    "world",
    "nation",
    "business",
    "technology",
    "entertainment",
    "sports",
    "science",
    "health"
  ]

  return (
    <nav className="bg-neutral-secondary-soft border-y border-default">
      <div className="max-w-screen-xl px-4 py-3 mx-auto">
        <div className="flex items-center">
          <ul className="flex flex-wrap gap-6 font-medium text-sm">

            {categories.map((cat, index) => (
              <li key={index}>
                <button
                  onClick={() => setCategory(cat)}
                  className="text-heading hover:underline capitalize"
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Home
