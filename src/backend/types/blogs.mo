import Common "common";

module {
  public type BlogPost = {
    id : Common.BlogId;
    title : Text;
    content : Text;
    coverImageUrl : Text;
    authorId : Common.UserId;
    authorName : Text;
    tags : [Text];
    published : Bool;
    likedBy : [Common.UserId];
    bookmarkedBy : [Common.UserId];
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type BlogSummary = {
    id : Common.BlogId;
    title : Text;
    coverImageUrl : Text;
    authorId : Common.UserId;
    authorName : Text;
    tags : [Text];
    published : Bool;
    likeCount : Nat;
    createdAt : Common.Timestamp;
  };

  public type CreateBlogRequest = {
    title : Text;
    content : Text;
    coverImageUrl : Text;
    tags : [Text];
  };

  public type UpdateBlogRequest = {
    id : Common.BlogId;
    title : Text;
    content : Text;
    coverImageUrl : Text;
    tags : [Text];
  };
};
