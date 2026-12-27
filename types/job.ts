export interface Job {
  slug: string;
  title: string;
  company_name: string;
  location: string;
  remote: boolean;
  tags: string[];
  url: string;
}

export interface ArbeitnowApiResponse {
  data: Job[];
}
