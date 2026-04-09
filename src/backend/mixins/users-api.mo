import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import UserTypes "../types/users";
import ProblemTypes "../types/problems";
import BlogLib "../lib/blogs";
import UserLib "../lib/users";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
  problems : Map.Map<CommonTypes.ProblemId, ProblemTypes.Problem>,
  submissions : List.List<ProblemTypes.Submission>,
  blogs : Map.Map<CommonTypes.BlogId, BlogLib.BlogInternal>,
) {
  public query ({ caller }) func getCallerUserProfile() : async ?UserTypes.UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    UserLib.getOwnProfile(profiles, caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(input : UserTypes.UserProfileInput) : async UserTypes.UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let now = Time.now();
    UserLib.saveOwnProfile(profiles, caller, input, now);
  };

  public query ({ caller }) func getUserProfile(userId : CommonTypes.UserId) : async ?UserTypes.UserProfile {
    // Users can view any profile; callers can always view their own
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    UserLib.getUserProfile(profiles, userId);
  };

  public query ({ caller }) func listAllUsers() : async [UserTypes.UserWithRole] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can list all users");
    };
    UserLib.listAllUsers(profiles, accessControlState);
  };

  public shared ({ caller }) func changeUserRole(userId : CommonTypes.UserId, role : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can change user roles");
    };
    let newRole : AccessControl.UserRole = switch (role) {
      case ("admin") #admin;
      case ("user") #user;
      case ("guest") #guest;
      case (_) Runtime.trap("Invalid role: must be 'admin', 'user', or 'guest'");
    };
    AccessControl.assignRole(accessControlState, caller, userId, newRole);
  };

  public query ({ caller }) func getAdminStats() : async CommonTypes.AdminStats {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view admin stats");
    };
    UserLib.getAdminStats(
      profiles,
      problems.size(),
      blogs.size(),
      submissions.size(),
    );
  };
};
