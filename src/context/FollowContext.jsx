import { createContext, useState } from "react";

export const FollowContext = createContext();

export const FollowProvider = ({ children }) => {
  const [followersMap, setFollowersMap] = useState({});
  const currentUserId = "user1";

  const toggleFollow = (profileId) => {
    setFollowersMap((prev) => {
      const profileFollowers = prev[profileId] || [];

      const isFollowing = profileFollowers.includes(currentUserId);

      return {
        ...prev,
        [profileId]: isFollowing
          ? profileFollowers.filter((id) => id !== currentUserId)
          : [...profileFollowers, currentUserId],
      };
    });
  };

  const isFollowing = (profileId) => {
    return (followersMap[profileId] || []).includes(currentUserId);
  };

  const getFollowersCount = (profileId) => {
    return (followersMap[profileId] || []).length;
  };

  return (
    <FollowContext.Provider
      value={{ toggleFollow, isFollowing, getFollowersCount }}
    >
      {children}
    </FollowContext.Provider>
  );
};
