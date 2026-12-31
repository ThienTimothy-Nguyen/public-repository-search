import { type Repo } from "../schemas/repository";

export default function RepoCard({ 
  repo,
}: {
  repo: Repo
}) {
  const fullName = repo.full_name.split("/")[1];
  return (
    <article className="repocard__wrapper">
        <section className="repocard__profile-wrapper">
          <figure className="repocard__profile-pic-wrapper">
            <a 
              href={repo.owner.html_url} 
              target="_blank"
            >
              <img 
                src={repo.owner.avatar_url}
                alt=""
                className="repocard__profile-pic" 
              />
            </a>
          </figure>
          <p>
            {repo.owner.login.length <= 30 
            ? repo.owner.login 
            : repo.owner.login.slice(0, 30) + "..."}
          </p>
        </section>
        <section>
          <a 
            href={repo.html_url}
            target="_blank"
            className="repocard__info"
          >
            {fullName} {repo.description ? `| ${repo.description}` : ""}
          </a>
        </section>
    </article>
  );
};
