
'"use client";'

import Hero from "@/components/Hero";
import Image from "next/image";

export default async function Home() {

  const res = await fetch("https://jsonplaceholder.typicode.com/albums",);
  if(!res.ok) throw new Error("Failed to fetch data");

  const albums = await res.json();

   
  
  return (

    <div className="grid grid-cols sm: grid-cols-2 md: grid-cols">
      {albums.map((album: { id: number; title: string }) => (
        <div key={album.id} className="p-4 border m-4 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold mb-2">Album {album.id}</h2>
          <p className="text-gray-700">{album.title}</p>
        </div>
      ))}
    
    </div>
   
  );
}
