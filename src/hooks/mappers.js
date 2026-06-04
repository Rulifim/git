export const mapUser = (apiUser) => {
  return {
    id: apiUser.id,
    username: apiUser.login,
    avatar: apiUser.avatar_url,
    followers: apiUser.followers,
  };
};
export const mapRepo = (apiRepo) => ({
  id: apiRepo.id,
  name: apiRepo.name,
  description: apiRepo.description,
  stars: apiRepo.stargazers_count,
  language: apiRepo.language,
});