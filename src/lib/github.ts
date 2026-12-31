import snapshot from "../data/github.json";

export type Repository = {
  name: string;
  language: string | null;
  stars: number;
  updatedAt: string;
  url: string;
};

export type Contribution = {
  date: string;
  level: number;
  count: number;
};

export function getRepo(name: string): Repository | undefined {
  return snapshot.repos.find((repo) => repo.name === name);
}

export const contributions: Contribution[] = snapshot.contributions;
export const snapshotDate: string = snapshot.snapshotDate;
