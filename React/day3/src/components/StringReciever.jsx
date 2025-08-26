import { useSelector } from "react-redux";

const PalindromeChecker = () => {
  const word = useSelector((state) => state.palindrome.input);
  console.log("input: ", word);
  const isPalindrome =
    word.toLowerCase() === word.toLowerCase().split("").reverse().join("");

  return (
    <div>
      <h2>Palindrome Checker</h2>
      <p>Word: {word}</p>
      {word && (
        <p>
          Result:{" "}
          <strong>
            {isPalindrome ? "✅ Palindrome" : "❌ Not a Palindrome"}
          </strong>
        </p>
      )}
    </div>
  );
};

export default PalindromeChecker;
