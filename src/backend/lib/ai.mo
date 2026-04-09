import Runtime "mo:core/Runtime";
import CommonTypes "../types/common";

module {
  public type ExplainCodeRequest = {
    code : Text;
    language : CommonTypes.Language;
    question : ?Text;
  };

  public type ExplainCodeResponse = {
    explanation : Text;
  };
};
