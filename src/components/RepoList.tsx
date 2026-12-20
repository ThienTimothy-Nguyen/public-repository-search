import type { Dispatch, SetStateAction } from "react";
import RepoCard from "./RepoCard";
import type { Repo } from "../schemas/repository";

interface RepoListProps {
  repos: Repo[],
  page: number,
  setPage: Dispatch<SetStateAction<number>> 
}

export default function RepoList({
  repos, 
  page,
  setPage, 
}: RepoListProps) {
  return (
    <div className="">
      <ol className="">
        {
          repos.map(repo => (
            <li key={repo.id}>
              <RepoCard repo={repo} />
            </li>
          ))  
        }
      </ol>
      <input 
        type="number"
        value={page} 
        onChange={(event) => setPage(Number(event.target.value))} 
      />
    </div>
  )
}