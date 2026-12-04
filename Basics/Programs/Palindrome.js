let s = "racecar";
let i = 0;
let j = s.length-1;
function isPalindrome(s){
    while(i<j){
        if(s.charAt(i)!==s.charAt(j)){
            console.log("Not a Palindrome");
            return;
        }
        i++;j--;
    }
    console.log("Is Palindrome");
}
isPalindrome(s.toLowerCase());
