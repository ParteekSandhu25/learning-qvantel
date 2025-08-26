const IsPalindrome = ({ str }) => {
  const isValidPalindrome = (str) => {
    let i = 0;
    let j = str.length - 1;

    while (i < j) {
      if (str[i] !== str[j]) {
        return false;
      }
      i++;
      j--;
    }
    return true;
  };

  return (
    <h1>
      {str} {isValidPalindrome(str) ? "is" : "isn't"} a palindrome
    </h1>
  );
};

export default IsPalindrome;
