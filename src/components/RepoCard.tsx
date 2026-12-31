import { type Repo } from "../schemas/repository";

// export const RepoOwnerSchema = z.object({
//   id: z.number(),
//   login: z.string(), // name of the owner
//   avatar_url: z.string(),
//   type: z.string(),
//   html_url: z.string(),
// });

// export const RepoSchema = z.object({
//   id: z.number(),
//   full_name: z.string(),
//   html_url: z.string(),
//   owner: RepoOwnerSchema,
// });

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
            {fullName} | {repo.description}
          </a>
        </section>
    </article>
  );
};
