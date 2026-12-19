export interface Repo {
  id: number,
  full_name: string,
  html_url: string,
  owner: RepoOwner,
}

export interface RepoOwner {
  id: string,
  login: string, // name of the owner
  avatar_url: string,
  type: string,
  html_url: string,
}