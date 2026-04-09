import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import UserTypes "../types/users";
import BlogTypes "../types/blogs";
import BlogLib "../lib/blogs";

mixin (
  accessControlState : AccessControl.AccessControlState,
  blogs : Map.Map<CommonTypes.BlogId, BlogLib.BlogInternal>,
  nextBlogId : { var n : Nat },
  profiles : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
) {
  public query func listBlogs() : async [BlogTypes.BlogSummary] {
    BlogLib.listBlogs(blogs, true);
  };

  public query ({ caller }) func listAllBlogsAdmin() : async [BlogTypes.BlogSummary] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can list all blogs");
    };
    BlogLib.listBlogs(blogs, false);
  };

  public query func getBlog(id : CommonTypes.BlogId) : async ?BlogTypes.BlogPost {
    BlogLib.getBlog(blogs, id);
  };

  public shared ({ caller }) func createBlog(req : BlogTypes.CreateBlogRequest) : async BlogTypes.BlogPost {
    // Authors and admins can create blogs
    let role = AccessControl.getUserRole(accessControlState, caller);
    let canCreate = switch (role) {
      case (#admin) true;
      case (#user) true;  // #user covers author role; frontend enforces author-only UI
      case (#guest) false;
    };
    if (not canCreate) {
      Runtime.trap("Unauthorized: Must be logged in to create a blog");
    };
    let authorName = switch (profiles.get(caller)) {
      case (?p) p.name;
      case null "Anonymous";
    };
    let now = Time.now();
    let blog = BlogLib.createBlog(blogs, nextBlogId.n, caller, authorName, req, now);
    nextBlogId.n += 1;
    blog;
  };

  public shared ({ caller }) func updateBlog(req : BlogTypes.UpdateBlogRequest) : async BlogTypes.BlogPost {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update a blog");
    };
    let now = Time.now();
    BlogLib.updateBlog(blogs, caller, req, now);
  };

  public shared ({ caller }) func publishBlog(id : CommonTypes.BlogId, publish : Bool) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to publish a blog");
    };
    BlogLib.publishBlog(blogs, caller, id, publish);
  };

  public shared ({ caller }) func likeBlog(id : CommonTypes.BlogId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to like a blog");
    };
    BlogLib.likeBlog(blogs, caller, id);
  };

  public shared ({ caller }) func bookmarkBlog(id : CommonTypes.BlogId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to bookmark a blog");
    };
    BlogLib.bookmarkBlog(blogs, caller, id);
  };

  public query ({ caller }) func getBookmarkedBlogs() : async [BlogTypes.BlogSummary] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view bookmarks");
    };
    BlogLib.getBookmarkedBlogs(blogs, caller);
  };
};
