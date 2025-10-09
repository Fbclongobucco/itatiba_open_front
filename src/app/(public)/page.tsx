"use client";

import { useState } from "react";

export default function Home() {

  const [name, setName] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;


  async function fetchData() {

    const response = await fetch(`${apiBaseUrl}/users/Fbclongobucco`);

    if (!response.ok) {
      throw new Error('Failed to fetch data from API');
    }
    return response.json();
  }

  function handleClick() {
    fetchData().then(data => {
      setName(data.name);
      setPhotoUrl(data.avatar_url);
    }).catch(error => {
      console.error('Error fetching data:', error);
    });
  }


  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h2>Itatiba Open 2025</h2>
      <main>
        <h2 className="text-3xl mb-4">
          Name: {name} <br />
        </h2>
        <hr />
        <img className="m-auto" src={photoUrl} alt={name ? `${name}'s avatar` : "User avatar"} width={200} height={200} />
        <hr />
        <button onClick={handleClick} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer m-auto w-full">
          chamar api
        </button>

      </main>
    </div>
  );
}
