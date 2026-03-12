import axios from "axios"
import { useQuery } from "@tanstack/react-query"

const Profile = () => {

  const token = localStorage.getItem("token")

  const { data, isLoading, error } = useQuery({

    queryKey:["profile"],

    queryFn: async () => {

      const res = await axios.get(
        "http://localhost:5000/api/profile",
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      )

      return res.data
    }

  })

  if(isLoading) return <h1 className="text-center mt-20">Loading...</h1>

  if(error) return <h1 className="text-center mt-20 text-red-500">Error loading profile</h1>

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-xl rounded-xl p-8 w-[450px]">

        <h2 className="text-2xl font-bold mb-6 text-center">
          User Profile
        </h2>

        <div className="space-y-4">

          <div className="border p-4 rounded-lg">
            <p className="text-gray-500">Name</p>
            <h3 className="text-lg font-semibold">{data.name}</h3>
          </div>

          <div className="border p-4 rounded-lg">
            <p className="text-gray-500">Email</p>
            <h3 className="text-lg font-semibold">{data.email}</h3>
          </div>

        </div>

      </div>

    </div>

  )
}

export default Profile