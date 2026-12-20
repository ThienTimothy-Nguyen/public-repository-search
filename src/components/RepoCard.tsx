import { type Repo } from "../schemas/repository"

export default function RepoCard({ 
  repo,
}: {
  repo: Repo
}) {
  return (
    <article>
      {repo.full_name.length <= 30 
        ? repo.full_name 
        : repo.full_name.slice(0, 31) + "..."}
    </article>
  )
}
