/* eslint-disable @typescript-eslint/no-unused-vars */
import { apiClient } from "@/lib/api-client";
import { IVideo } from "@/models/video";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function Home() {

  const [videos, setvideos] = useState<IVideo[]>([])

  useEffect(() => {
    const fetchVideo = async() => {
      try {
        const data = await apiClient.getVideos()
        if(!data){
          throw new Error("Could not fetch videos")
        }
        setvideos(data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchVideo()
  },[])

  return (
    <div >
        <h1>Instagram</h1>
    </div>
  );
}
