/* eslint-disable @typescript-eslint/no-explicit-any */
import { IVideo } from "@/models/video";

type FetchOptions = {
    method ?: "GET" | "POST" | "PUT" | "DELETE";
    body?: any;
    header?: Record<string,string> ;
}

export type VideoFormData = Omit<IVideo, "_id">

class ApiClient {
    private async fetch<T>(
        endpoint: string,
        options: FetchOptions = {}
    ) : Promise<T>{
        const { method ="GET", body,  header = {}} = options
        const defaultHeaders = {
            "content-type" : 'application/json',
            ...header // this includes all the default values present on the Header
        }
        const responce = await fetch(`/api${endpoint}`,{
                method,
                headers: defaultHeaders,
                body : body? JSON.stringify(body):undefined
            } 
        )
        if(!responce.ok){
            throw new Error(await responce.text());
        }

        return responce.json();   
    }
    
    async getVideos() {
        return this.fetch<IVideo[]>("/videos");
    }
    async getAVideos(id:string) {
        return this.fetch<IVideo[]>(`/videos/${id}`)
    }

    async createVideo(videoData:VideoFormData) {
        return this.fetch<IVideo[]>("/videos",{
            method:"POST",
            body:videoData
        })
    }
}

export const apiClient = new ApiClient();  