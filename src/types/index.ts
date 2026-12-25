type TBreadCrumbs = {
  id: number;
  label: string;
  slug?: string;
};

type TPaginatedData<T> = {
  data: T;
  perPage: number;
  page: number;
  total: number;
  lastPage: number;
  firstPageURL: string;
  lastPageURL: string;
  from: number;
  to: number;
  links: string[];
  path: string;
};

export type { TBreadCrumbs, TPaginatedData };
