import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(null)
  const [loadApi, setLoadApi] = useState(false)

  useEffect(() => {
    if (!loadApi) return

    fetch("https://forkify-api.herokuapp.com/api/v2/recipes?search=pizza")
      .then((res) => res.json())
      .then((json) => setData(json.data.recipes))
      .catch((err) => console.error(err))

  }, [loadApi])

  return (
    <div className="p-4">

      <button
        onClick={() => setLoadApi(true)}
        className="bg-blue-500 text-white px-4 py-2 mb-4"
      >
        Load Recipes
      </button><br />
 <button
        onClick={() => setLoadApi(true)}
        className="  bg-blue-500 text-white px-4 py-2 mb-4"
      >
        Recipes
      </button> <br /><button
        onClick={() => setLoadApi(true)}
        className="bg-blue-500 text-white px-4 py-2 mb-4"
      >
        Load
      </button>
      
      <div className="grid grid-cols-3 gap-4">

        {data?.map((item) => (
          <div key={item.id} className="shadow p-3 rounded bg-white">

            <img
              src={item.image_url}
              alt={item.title}
              className="w-full h-40 object-cover rounded"
            />

            <h2 className="text-blue-200 font-bold mt-2 ">
              {item.title}
            </h2>

            
          </div>
        ))}

      </div>

    </div>
  )
}

export default App