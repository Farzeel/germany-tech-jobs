export interface Job {
  slug: string;
  title: string;
  company_name: string;
  location: string;
  remote: boolean;
  tags: string[];
  url: string;
}

export interface JobDetail extends Job {
  description: string;
  job_types: string[];
  created_at: number;
}

export interface ArbeitnowApiResponse {
  data: JobDetail[];
}
