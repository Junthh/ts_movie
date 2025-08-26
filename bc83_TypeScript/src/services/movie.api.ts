import api from "./api";
import type { BaseApiResponse } from "@/interfaces/base.interface";
import type { Banner } from "@/interfaces/movie.interface";

export const getListBanner = async (): Promise<Banner[] | undefined> => {
  try {
    const response = await api.get<BaseApiResponse<Banner[]>>(
      "QuanLyPhim/LayDanhSachBanner"
    );
    return response.data.content;
  } catch (error) {
    console.log("Error", error);
  }
};
