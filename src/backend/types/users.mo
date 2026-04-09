import Common "common";

module {
  public type UserProfile = {
    id : Common.UserId;
    name : Text;
    bio : Text;
    avatarUrl : Text;
    joinedAt : Common.Timestamp;
  };

  public type UserProfileInput = {
    name : Text;
    bio : Text;
    avatarUrl : Text;
  };

  public type UserWithRole = {
    id : Common.UserId;
    name : Text;
    role : Text;
    joinedAt : Common.Timestamp;
  };
};
