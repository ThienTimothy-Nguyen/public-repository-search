import { type Dispatch, type SetStateAction } from "react";
import RepoCard from "./RepoCard";
import type { Repo } from "../schemas/repository";

interface RepoListProps {
  repos: Repo[],
  query: string,
  page: number,
  setPage: Dispatch<SetStateAction<number>> 
};

export default function RepoList({
  repos,
}: RepoListProps) {
  return (
      <ol className="repolist__list">
        {
          repos.map(repo => (
            <li key={repo.id}>
              <RepoCard repo={repo} />
            </li>
          ))  
        }
      </ol>
  );
};