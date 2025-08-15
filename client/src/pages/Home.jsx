import { useQuery } from "@tanstack/react-query";
import { api } from "../api/client.js";
import PostCard from "../components/PostCard.jsx";

async function fetchPosts(page = 1) {
  const { data } = await api.get(`/posts?page=${page}&limit=9`);
  return data;
}

export default function Home() {
  const { data, isLoading } = useQuery({ queryKey: ["posts", 1], queryFn: () => fetchPosts(1) });
  if (isLoading) return <div className="container">Loading...</div>;
  return (
    <div className="container">
      <h1>Latest Posts</h1>
      <div className="grid">
        {data.items.map((p) => <PostCard key={p._id} post={p} />)}
      </div>
    </div>
  );
}
