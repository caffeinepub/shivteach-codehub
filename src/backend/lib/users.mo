import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import UserTypes "../types/users";

module {
  public func getOwnProfile(
    profiles : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    caller : CommonTypes.UserId,
  ) : ?UserTypes.UserProfile {
    profiles.get(caller);
  };

  public func saveOwnProfile(
    profiles : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    caller : CommonTypes.UserId,
    input : UserTypes.UserProfileInput,
    now : CommonTypes.Timestamp,
  ) : UserTypes.UserProfile {
    let existing = profiles.get(caller);
    let joinedAt = switch (existing) {
      case (?p) p.joinedAt;
      case null now;
    };
    let profile : UserTypes.UserProfile = {
      id = caller;
      name = input.name;
      bio = input.bio;
      avatarUrl = input.avatarUrl;
      joinedAt;
    };
    profiles.add(caller, profile);
    profile;
  };

  public func getUserProfile(
    profiles : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    userId : CommonTypes.UserId,
  ) : ?UserTypes.UserProfile {
    profiles.get(userId);
  };

  func roleToText(role : AccessControl.UserRole) : Text {
    switch (role) {
      case (#admin) "admin";
      case (#user) "user";
      case (#guest) "guest";
    };
  };

  public func listAllUsers(
    profiles : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    accessControlState : AccessControl.AccessControlState,
  ) : [UserTypes.UserWithRole] {
    profiles.entries()
      |> _.map(func((userId, profile) : (CommonTypes.UserId, UserTypes.UserProfile)) : UserTypes.UserWithRole {
          let role = AccessControl.getUserRole(accessControlState, userId);
          {
            id = userId;
            name = profile.name;
            role = roleToText(role);
            joinedAt = profile.joinedAt;
          };
        })
      |> _.toArray();
  };

  public func getAdminStats(
    profiles : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    totalProblems : Nat,
    totalBlogs : Nat,
    totalSubmissions : Nat,
  ) : CommonTypes.AdminStats {
    {
      totalUsers = profiles.size();
      totalProblems;
      totalBlogs;
      totalSubmissions;
    };
  };
};
