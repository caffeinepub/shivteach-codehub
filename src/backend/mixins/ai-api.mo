import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import AccessControl "mo:caffeineai-authorization/access-control";
import AiLib "../lib/ai";

mixin (
  accessControlState : AccessControl.AccessControlState,
) {
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public shared ({ caller }) func explainCode(req : AiLib.ExplainCodeRequest) : async AiLib.ExplainCodeResponse {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to use AI features");
    };
    let langText = switch (req.language) {
      case (#cpp) "C++";
      case (#java) "Java";
      case (#python) "Python";
      case (#javascript) "JavaScript";
    };
    let questionPart = switch (req.question) {
      case (?q) "\n\nSpecific question: " # q;
      case null "";
    };
    let prompt = "You are a helpful coding tutor. Explain the following " # langText # " code in plain English, step by step. Be concise and beginner-friendly.\n\nCode:\n```" # langText # "\n" # req.code # "\n```" # questionPart;
    let body = "{\"model\":\"gpt-3.5-turbo\",\"messages\":[{\"role\":\"user\",\"content\":" # escapeJson(prompt) # "}],\"max_tokens\":500}";
    let response = await OutCall.httpPostRequest(
      "https://api.openai.com/v1/chat/completions",
      [
        { name = "Content-Type"; value = "application/json" },
        { name = "Authorization"; value = "Bearer YOUR_OPENAI_API_KEY" },
      ],
      body,
      transform,
    );
    // Return raw JSON — frontend parses it
    { explanation = response };
  };

  // Minimal JSON string escaper for embedding in JSON body
  func escapeJson(s : Text) : Text {
    let backslash : Char = '\u{5C}';
    let quote : Char = '\u{22}';
    var result = "\"";
    for (c in s.toIter()) {
      let part : Text = if (c == backslash) {
        "\\\\"
      } else if (c == quote) {
        "\\\""
      } else if (c == '\n') {
        "\\n"
      } else if (c == '\r') {
        "\\r"
      } else if (c == '\t') {
        "\\t"
      } else {
        Text.fromChar(c)
      };
      result := result # part;
    };
    result # "\"";
  };
};
