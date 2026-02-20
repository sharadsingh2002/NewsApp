import React, { useEffect, useState } from 'react'

function Fetch({ category }) {

  const [data, setData] = useState([])
  const [selectedNews, setSelectedNews] = useState(null)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)


  const apiToken = import.meta.env.VITE_GNEWS_TOKEN

  const fetchNews = async () => {
    try {
      setLoading(true)

      const url = search
        ? `https://gnews.io/api/v4/search?q=${search}&token=${apiToken}&lang=en&max=10&page=${page}`
        : `https://gnews.io/api/v4/top-headlines?topic=${category}&token=${apiToken}&lang=en&max=10&page=${page}`


      const res = await fetch(url)
      const result = await res.json()

      setData(result.articles || [])
      setSelectedNews(null)

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    fetchNews()
  }, [category, page])


  return (
    <div className="max-w-6xl mx-auto p-4">

      <div className="mb-6 flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search news..."
          className="border p-2 rounded w-full"
        />

        <button
          onClick={() => fetchNews()}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Search
        </button>
      </div>


      <h2 className="text-2xl font-bold mb-6 capitalize">
        {category} News
      </h2>

      {/* DETAIL VIEW */}
      {selectedNews && (
        <div className="mb-10 p-6 border  rounded-2xl shadow-lg bg-white">
          <img
            src={selectedNews.image}
            alt=""
            className="w-full h-80 object-cover rounded-lg mb-4"
          />
          <h3 className="text-2xl font-bold mb-2">
            {selectedNews.title}
          </h3>
          <p className="text-gray-600 mb-4">
            {selectedNews.description}
          </p>
          <a
            href={selectedNews.url}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 font-semibold"
          >
            Read Full Article →
          </a>
        </div>
      )}

      {loading && (
        <div className="flex justify-center items-center h-40">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}


      {/* GRID VIEW */}

      {!loading && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedNews(item)}
              className="cursor-pointer border rounded-xl shadow hover:shadow-xl transition duration-300 bg-white"
            >
              <img
                src={item.image}
                alt=""
                className="w-full h-48 object-cover rounded-t-xl"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">
                  {item.source.name}
                </p>
              </div>
            </div>
          ))}
        </div>

      )}

      <div className="flex justify-center gap-4 mt-8">
        <button
          disabled={page === 1}
          onClick={() => setPage(prev => prev - 1)}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="px-4 py-2 font-semibold">
          Page {page}
        </span>

        <button
          onClick={() => setPage(prev => prev + 1)}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Next
        </button>
      </div>


    </div>
  )
}

export default Fetch
