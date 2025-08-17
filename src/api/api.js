import axios from "axios";
import { getAccessToken } from "../utils/localStorage";

export const BASE_URL = "https://api-dev.thepicmeapp.com/api/v1";
axios.defaults.baseURL = BASE_URL;

export const setApiHeader = async () => {
  const token = await getAccessToken();
  axios.defaults.headers.common.Authorization = token || "";
};

export const postAPIWithoutAuth = async (url, body) => {
  try {
    const res = await axios.post(url, body);
    return {
      data: res.data,
      status: res.status,
      success: true,
      headers: res.headers,
    };
  } catch (err) {
    return { data: err.response?.data, success: false };
  }
};

export const postAPIWithAuth = async (url, body, headers) => {
  try {
    await setApiHeader();
    let res;
    if (headers) {
      res = await axios.post(url, body, { headers });
    } else {
      res = await axios.post(url, body);
    }
    return { data: res.data, status: res.status, success: true };
  } catch (err) {
    console.log(err, "error in post api");
    return { data: err.response?.data, success: false };
  }
};

export const putAPIWithAuth = async (url, body) => {
  try {
    await setApiHeader();
    const res = await axios.put(url, body);
    return { data: res.data, status: res.status, success: true };
  } catch (err) {
    console.log(err, "err");
    return { data: err.response?.data, success: false };
  }
};

export const getApiWithAuth = async (url) => {
  try {
    await setApiHeader();
    const res = await axios.get(url);
    return { data: res?.data, status: res.status, success: true };
  } catch (err) {
    return { data: err?.response?.data, success: false };
  }
};

export const patchApiWithAuth = async (url, body) => {
  try {
    await setApiHeader();
    const res = await axios.patch(url, body);
    return { data: res.data, status: res.status, success: true };
  } catch (err) {
    return { data: err.response?.data, success: false };
  }
};

export const deleteApi = async (url) => {
  try {
    await setApiHeader();
    const res = await axios.delete(url);
    return { data: res.data, status: res.status, success: true };
  } catch (err) {
    return { data: err.response?.data, success: false };
  }
};

const RemoveApiHeader = () => {
  delete axios.defaults.headers.common.Authorization;
};

export const serachPhotographer = async (params) => {
  await setApiHeader();
  try {
    const res = await axios.get("/customers/search_photographer", { params });
    return { data: res.data, status: res.status, success: true };
  } catch (err) {
    return { data: err?.response?.data, success: false };
  }
};

export const getPhotographerById = async (id) => {
  try {
    await setApiHeader(); // important for direct URL loads
    const response = await axios.get(`/photographers/${id}`);
    const photographerData = response.data?.data || response.data;

    return {
      success: true,
      data: photographerData,
    };
  } catch (error) {
    console.error("Photographer fetch error:", {
      url: error?.config?.url,
      status: error?.response?.status,
      data: error?.response?.data,
    });
    return {
      success: false,
      message: error?.response?.data?.message || "Failed to fetch photographer",
    };
  }
};

export const getReviewsByPhotographerId = async (
  photographerId,
  { page = 1, limit = 12 } = {}
) => {
  try {
    await setApiHeader();
    const res = await axios.get(`/reviews`, {
      params: { user_id: photographerId, page, limit },
    });

    console.log("Reviews API Response:", res.data);

    const raw = res.data?.data ?? [];
    const reviews = Array.isArray(raw) ? raw : [];

    return {
      success: true,
      data: {
        reviews,
        meta: { page, limit, hasMore: res.data?.meta?.total_pages > page },
      },
    };
  } catch (error) {
    console.error("Reviews fetch error:", error?.response || error);
    return {
      success: false,
      message: "No reviews available.",
    };
  }
};

export const getPackagesByPhotographerId = async (photographerId) => {
  try {
    await setApiHeader();
    const response = await axios.get(
      `/packages?photographer_id=${photographerId}`
    );

    const packages = response.data?.data || response.data || [];
    const updatedPackages = packages.map((pkg) => ({
      ...pkg,
      photographer_id: photographerId,
    }));

    return {
      success: true,
      data: updatedPackages,
    };
  } catch (error) {
    console.error("Packages fetch error:", error?.response || error);
    return {
      success: false,
      message: error?.response?.data?.message || "Failed to fetch packages",
    };
  }
};

export const getPackageById = async (packageId) => {
  try {
    await setApiHeader();
    const response = await axios.get(`/packages/${packageId}`);
    return {
      success: true,
      data: response.data?.data || response.data,
    };
  } catch (error) {
    console.error("Package fetch error:", error?.response || error);
    return {
      success: false,
      message: error?.response?.data?.message || "Failed to fetch package",
    };
  }
};

export const getPhotographerCalendar = async (packageId) => {
  try {
    await setApiHeader();
    const response = await axios.get(`/photographers/calendar/${packageId}`);
    return {
      success: true,
      data: response.data?.data || response.data,
    };
  } catch (error) {
    console.error("Photographer Calendar fetch error:", {
      url: error?.config?.url,
      status: error?.response?.status,
      data: error?.response?.data,
    });
    return {
      success: false,
      message:
        error?.response?.data?.message ||
        "Failed to fetch photographer calendar",
    };
  }
};
