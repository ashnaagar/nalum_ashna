import api from "./api"; 

export const searchProfiles = async (filters: {
  q?: string;                
  skills?: string[];
  branch?: string;
  batch?: string | number;
  campus?: string;
  min_exp?: number;
  max_exp?: number;
  degree?: string;
  has_cv?: boolean;
  social?: string;
  sort?: "relevance" | "latest" | "experience";
  page?: number;
  limit?: number;
}) => {
  const params: any = {};


  if (filters.q) params.name = filters.q; 
  if (filters.skills?.length) params.skills = filters.skills.join(",");
  if (filters.branch) params.branch = filters.branch;
  if (filters.batch) params.graduationYear = filters.batch; 
  if (filters.campus) params.campus = filters.campus;
  if (filters.min_exp) params.min_exp = filters.min_exp;
  if (filters.max_exp) params.max_exp = filters.max_exp;
  if (filters.degree) params.degree = filters.degree;
  if (filters.has_cv !== undefined) params.has_cv = filters.has_cv;
  if (filters.social) params.social = filters.social;
  if (filters.sort) params.sort = filters.sort;
  if (filters.page) params.page = filters.page;
  if (filters.limit) params.limit = filters.limit;

  try {
    const response = await api.get("/profile/search", { params });
    return response.data;  // backend returns { profiles, totalPages, currentPage }
  } catch (error: any) {
    console.error("Error fetching profiles:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch profiles");
  }
};
