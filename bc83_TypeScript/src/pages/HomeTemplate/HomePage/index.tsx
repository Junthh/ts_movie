import { getListBanner } from "@/services/movie.api";
import { useAuthStore } from "@/store/auth.store";
import { useQuery } from "@tanstack/react-query";

export default function HomePage() {
  const { data = [], isLoading, error } = useQuery({
    queryKey: ["get-banners"],
    queryFn: () => getListBanner()
  })

  const { user, setUser, clearUser } = useAuthStore((state: any) => state)
  console.log("user", user);

  const handleLogin = () => {
    const user = {
      name: "luc",
      age: 12,
      accesToken: "xxx"
    }
    setUser(user)
  }

  const handleLogout = () => {
    clearUser()
  }


  console.log("data", data);

  return (
    <div>
      <div>
        {user ? <button onClick={handleLogout}>Logout</button> : <button className="p-3 bg-green-500 text-white rounded-md" onClick={handleLogin}>Login</button>}
      </div>
      <h1>Banners</h1>
      {data.map((item) => {
        return (
          <div key={item.maBanner}>
            <img src={item.hinhAnh} className="w-full h-screen" />
          </div>
        )
      })}
    </div>
  )
}
