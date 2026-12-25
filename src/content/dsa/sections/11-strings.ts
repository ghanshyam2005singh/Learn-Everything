import type { DSASection, DSATopic } from '@/types/dsa';

const stringProblem = (
  id: string,
  title: string,
  difficulty: DSATopic['difficulty'],
  statement: string,
  input: string,
  output: string,
  intuition: string,
  steps: string[],
  time: string,
  space: string,
  code: string,
): DSATopic => ({
  id,
  slug: id,
  title,
  type: 'problem',
  difficulty,
  pattern: 'String traversal and construction',
  problemStatement: statement,
  examples: [{ input, output }],
  approaches: [{ name: 'Direct string algorithm', intuition, steps, complexity: { time, space }, code }],
  hints: steps,
  solution: code,
  solutionExplanation: 'The ordered steps describe the string transformation or invariant used by the implementation.',
  leetcodeUrl: `https://leetcode.com/problems/${id}/`,
  keyTakeaways: [intuition],
});

const basicStringChecklistProblems: DSATopic[] = [
  stringProblem('valid-palindrome', 'Valid Palindrome', 'easy', 'Check whether a string is a palindrome after ignoring non-alphanumeric characters and letter case.', '"A man, a plan, a canal: Panama"', 'true', 'Compare normalized characters from both ends; punctuation and spaces are skipped.', ['Set left and right at the ends.', 'Skip non-alphanumeric characters on either side.', 'Compare lowercase versions of the remaining characters.', 'Move inward and return false on a mismatch; otherwise true.'], 'O(n)', 'O(1)', `bool isPalindrome(string s) {
    int l=0,r=static_cast<int>(s.size())-1;
    while(l<r){
        while(l<r&&!isalnum(static_cast<unsigned char>(s[l])))++l;
        while(l<r&&!isalnum(static_cast<unsigned char>(s[r])))--r;
        if(tolower(static_cast<unsigned char>(s[l]))!=tolower(static_cast<unsigned char>(s[r])))return false;
        ++l;--r;
    }
    return true;
}`),
  stringProblem('reverse-string', 'Reverse String', 'easy', 'Reverse a character array in place.', 's=["h","e","l","l","o"]', '["o","l","l","e","h"]', 'Swapping symmetric characters reverses the sequence using constant extra space.', ['Place pointers at the first and last character.', 'Swap the characters while left is smaller than right.', 'Move both pointers inward.'], 'O(n)', 'O(1)', `void reverseString(vector<char>& s) {
    int l=0,r=static_cast<int>(s.size())-1;
    while(l<r)swap(s[l++],s[r--]);
}`),
  stringProblem('reverse-vowels-of-a-string', 'Reverse Vowels of a String', 'easy', 'Reverse only the vowels in a string while leaving all other characters in place.', '"hello"', '"holle"', 'Two pointers skip consonants and swap the next vowel on each side.', ['Scan from both ends.', 'Advance left until it points at a vowel.', 'Move right leftward until it points at a vowel.', 'Swap the vowels, then continue inward.'], 'O(n)', 'O(1)', `string reverseVowels(string s) {
    auto vowel=[](char c){c=tolower(static_cast<unsigned char>(c));return c=='a'||c=='e'||c=='i'||c=='o'||c=='u';};
    int l=0,r=static_cast<int>(s.size())-1;
    while(l<r){while(l<r&&!vowel(s[l]))++l;while(l<r&&!vowel(s[r]))--r;swap(s[l++],s[r--]);}
    return s;
}`),
  stringProblem('first-unique-character-in-a-string', 'First Unique Character in a String', 'easy', 'Return the index of the first character that occurs exactly once, or -1 if none exists.', '"loveleetcode"', '2', 'Count each character first, then scan again to preserve the original order.', ['Count all lowercase letters.', 'Scan the string from left to right.', 'Return the first index whose count is one, or -1.'], 'O(n)', 'O(1)', `int firstUniqChar(string s) {
    int freq[26]={};
    for(char c:s)++freq[c-'a'];
    for(int i=0;i<static_cast<int>(s.size());++i)if(freq[s[i]-'a']==1)return i;
    return -1;
}`),
  stringProblem('ransom-note', 'Ransom Note', 'easy', 'Determine whether ransomNote can be constructed using each character in magazine at most once.', 'ransomNote="aa", magazine="aab"', 'true', 'Magazine characters are available resources; decrement a frequency whenever a note character consumes one.', ['Count magazine characters.', 'For each character in ransomNote, fail if its count is zero.', 'Otherwise decrement the count and succeed after all characters.'], 'O(m+n)', 'O(1)', `bool canConstruct(string ransomNote, string magazine) {
    int freq[26]={}; for(char c:magazine)++freq[c-'a'];
    for(char c:ransomNote)if(freq[c-'a']--==0)return false;
    return true;
}`),
  stringProblem('find-the-difference', 'Find the Difference', 'easy', 'String t is formed by shuffling s and adding one character. Return the added character.', 's="abcd", t="abcde"', '"e"', 'XOR cancels matching character pairs and leaves the added character.', ['Initialize result with zero.', 'XOR every character in s and t into result.', 'Return the remaining character.'], 'O(n)', 'O(1)', `char findTheDifference(string s, string t) {
    char x=0; for(char c:s)x^=c; for(char c:t)x^=c; return x;
}`),
  stringProblem('word-pattern', 'Word Pattern', 'easy', 'Check whether a pattern and a space-separated sentence have a one-to-one mapping between pattern characters and words.', 'pattern="abba", s="dog cat cat dog"', 'true', 'A valid correspondence must be consistent in both directions, so track character-to-word and word-to-character mappings.', ['Split the sentence into words.', 'Reject if the word count differs from the pattern length.', 'For each pair, enforce the same mapping in both maps.', 'Return true if every pair is consistent.'], 'O(n)', 'O(n)', `bool wordPattern(string pattern, string s) {
    istringstream in(s); vector<string> words; string w;
    while(in>>w)words.push_back(w);
    if(words.size()!=pattern.size())return false;
    unordered_map<char,string> a; unordered_map<string,char> b;
    for(int i=0;i<static_cast<int>(pattern.size());++i){
        char c=pattern[i];
        if((a.count(c)&&a[c]!=words[i])||(b.count(words[i])&&b[words[i]]!=c))return false;
        a[c]=words[i];b[words[i]]=c;
    }
    return true;
}`),
];

const advancedStringChecklistProblems: DSATopic[] = [
  stringProblem('valid-palindrome-ii', 'Valid Palindrome II', 'easy', 'Determine whether a string can become a palindrome after deleting at most one character.', '"abca"', 'true', 'The first mismatch identifies the only two possible deletions: skip the left character or skip the right one.', ['Compare characters from both ends.', 'At the first mismatch, test the remaining range after deleting either endpoint.', 'Return true if either range is a palindrome.'], 'O(n)', 'O(1)', `bool validPalindrome(string s) {
    auto check=[&](int l,int r){while(l<r)if(s[l++]!=s[r--])return false;return true;};
    int l=0,r=static_cast<int>(s.size())-1;
    while(l<r&&s[l]==s[r]){++l;--r;}
    return l>=r||check(l+1,r)||check(l,r-1);
}`),
  stringProblem('longest-palindrome', 'Longest Palindrome', 'easy', 'Using the letters of a string, return the length of the longest palindrome that can be built.', '"abccccdd"', '7', 'Each character can contribute pairs to both sides; at most one leftover character can occupy the center.', ['Count each character.', 'Add the largest even count from each character.', 'If any odd count remains unused, add one center character.', 'Return the length.'], 'O(n)', 'O(1)', `int longestPalindrome(string s) {
    int freq[128]={};for(unsigned char c:s)++freq[c];
    int len=0;bool center=false;
    for(int count:freq){len+=count/2*2;if(count%2)center=true;}
    return len+(center?1:0);
}`),
  stringProblem('shortest-palindrome', 'Shortest Palindrome', 'hard', 'Add characters only to the front of a string to make it a palindrome; return the shortest possible result.', '"aacecaaa"', '"aaacecaaa"', 'Find the longest palindromic prefix. The remaining suffix must be reversed and prepended.', ['Reverse the string.', 'Use KMP prefix-function on s + separator + reverse(s) to get the longest palindromic prefix length.', 'Reverse the unmatched suffix and prepend it to s.'], 'O(n)', 'O(n)', `string shortestPalindrome(string s) {
    string rev=s;reverse(rev.begin(),rev.end());
    string joined=s+"#"+rev;vector<int> pi(joined.size());
    for(int i=1;i<static_cast<int>(joined.size());++i){
        int j=pi[i-1];while(j>0&&joined[i]!=joined[j])j=pi[j-1];
        if(joined[i]==joined[j])++j;pi[i]=j;
    }
    return rev.substr(0,s.size()-pi.back())+s;
}`),
  stringProblem('palindrome-partitioning', 'Palindrome Partitioning', 'medium', 'Return every way to split a string so each piece is a palindrome.', 's="aab"', '[["a","a","b"],["aa","b"]]', 'Backtracking tries each palindromic prefix and recursively partitions the remaining suffix.', ['At a start index, try each possible end index.', 'If that substring is a palindrome, append it to the current partition.', 'Recurse from the next index.', 'When start reaches the string length, save the partition; then backtrack.'], 'O(n*2^n)', 'O(n) recursion excluding output', `vector<vector<string>> partition(string s) {
    vector<vector<string>> out;vector<string> path;
    auto pal=[&](int l,int r){while(l<r)if(s[l++]!=s[r--])return false;return true;};
    function<void(int)> dfs=[&](int start){
        if(start==static_cast<int>(s.size())){out.push_back(path);return;}
        for(int end=start;end<static_cast<int>(s.size());++end)if(pal(start,end)){
            path.push_back(s.substr(start,end-start+1));dfs(end+1);path.pop_back();
        }
    };
    dfs(0);return out;
}`),
  stringProblem('find-the-index-of-the-first-occurrence-in-a-string', 'Find the Index of the First Occurrence in a String (strStr)', 'easy', 'Return the starting index of the first occurrence of needle in haystack, or -1 if it does not occur.', 'haystack="sadbutsad", needle="sad"', '0', 'C++ string::find performs the required substring search and returns the first matching position.', ['Search for needle inside haystack.', 'If the result is npos, return -1.', 'Otherwise convert and return the position.'], 'O(n*m) worst case', 'O(1) auxiliary', `int strStr(string haystack, string needle) {
    size_t pos=haystack.find(needle);
    return pos==string::npos?-1:static_cast<int>(pos);
}`),
  stringProblem('repeated-substring-pattern', 'Repeated Substring Pattern', 'easy', 'Determine whether a nonempty string can be built by repeating one of its proper substrings.', '"abab"', 'true', 'The longest proper prefix that is also a suffix reveals a candidate period; divisibility confirms repetition.', ['Build the KMP prefix-function.', 'Let period=n-prefix[n-1].', 'Return true when prefix length is positive and n is divisible by period.'], 'O(n)', 'O(n)', `bool repeatedSubstringPattern(string s) {
    int n=s.size();vector<int> pi(n);
    for(int i=1;i<n;++i){int j=pi[i-1];while(j>0&&s[i]!=s[j])j=pi[j-1];if(s[i]==s[j])++j;pi[i]=j;}
    int p=n-pi[n-1];return pi[n-1]>0&&n%p==0;
}`),
  stringProblem('add-strings', 'Add Strings', 'easy', 'Return the sum of two nonnegative integers represented as decimal strings, without converting them to numeric types.', 'num1="456", num2="77"', '"533"', 'Add digits from right to left while carrying, just as with handwritten addition.', ['Start at both string ends with carry=0.', 'Add available digits and carry, append the result digit.', 'Continue while digits or carry remain.', 'Reverse the collected digits.'], 'O(max(n,m))', 'O(max(n,m)) output', `string addStrings(string a,string b) {
    int i=a.size()-1,j=b.size()-1,carry=0;string out;
    while(i>=0||j>=0||carry){int sum=carry+(i>=0?a[i--]-'0':0)+(j>=0?b[j--]-'0':0);out.push_back(char('0'+sum%10));carry=sum/10;}
    reverse(out.begin(),out.end());return out;
}`),
  stringProblem('multiply-strings', 'Multiply Strings', 'medium', 'Multiply two nonnegative integers represented as strings without converting them to built-in numeric types.', 'num1="123", num2="45"', '"5535"', 'The product of two digits at positions i and j contributes at positions i+j and i+j+1 in a decimal result array.', ['Return "0" if either input is zero.', 'Multiply every digit pair and add to the corresponding result slot.', 'Propagate carries from right to left.', 'Skip leading zeroes and convert remaining digits to a string.'], 'O(n*m)', 'O(n+m)', `string multiply(string a,string b) {
    if(a=="0"||b=="0")return "0";
    int n=a.size(),m=b.size();vector<int> d(n+m);
    for(int i=n-1;i>=0;--i)for(int j=m-1;j>=0;--j){int x=(a[i]-'0')*(b[j]-'0')+d[i+j+1];d[i+j+1]=x%10;d[i+j]+=x/10;}
    string out;int i=0;while(i<static_cast<int>(d.size())&&d[i]==0)++i;
    for(;i<static_cast<int>(d.size());++i)out.push_back(char('0'+d[i]));
    return out;
}`),
  stringProblem('string-compression', 'String Compression', 'medium', 'Compress consecutive equal characters in place by writing the character and, when needed, its run length. Return the new length.', 'chars=["a","a","b","b","c","c","c"]', '6; chars begins ["a","2","b","2","c","3"]', 'A read pointer finds each run; a write pointer stores its compact representation.', ['Read each consecutive run.', 'Write its character.', 'If run length exceeds one, write each decimal digit of the length.', 'Return the write pointer.'], 'O(n)', 'O(1)', `int compress(vector<char>& chars) {
    int write=0,n=chars.size();
    for(int i=0;i<n;){int j=i;while(j<n&&chars[j]==chars[i])++j;
        chars[write++]=chars[i];int count=j-i;
        if(count>1)for(char c:to_string(count))chars[write++]=c;
        i=j;
    }
    return write;
}`),
  stringProblem('decode-string', 'Decode String', 'medium', 'Decode expressions of the form k[encoded_string], where the bracketed string is repeated k times; nested expressions are allowed.', '"3[a2[c]]"', '"accaccacc"', 'A stack stores the outer string and repeat count while each bracketed level is decoded.', ['Accumulate multi-digit repeat counts.', 'On [, push the current string and count, then reset them.', 'On ], repeat the current segment and append it to the saved prefix.', 'Append ordinary characters directly.'], 'O(decoded length)', 'O(decoded length)', `string decodeString(string s) {
    stack<int> counts;stack<string> prefixes;string cur;int k=0;
    for(char c:s){
        if(isdigit(static_cast<unsigned char>(c)))k=k*10+c-'0';
        else if(c=='['){counts.push(k);prefixes.push(cur);k=0;cur.clear();}
        else if(c==']'){string part=cur;cur=prefixes.top();prefixes.pop();int times=counts.top();counts.pop();while(times--)cur+=part;}
        else cur.push_back(c);
    }
    return cur;
}`),
  stringProblem('basic-calculator-ii', 'Basic Calculator II', 'medium', 'Evaluate a nonnegative integer expression containing +, -, *, and / with standard precedence and truncating integer division.', '"3+2*2"', '7', 'Store each term of the current addition/subtraction group; multiplication and division update the last term immediately.', ['Scan the expression while accumulating a number.', 'At an operator or the end, apply the previous operator to the number and stack.', 'For + or -, push a signed term; for * or /, combine with the stack top.', 'Sum the stack.'], 'O(n)', 'O(n)', `int calculate(string s) {
    vector<long long> st;long long num=0;char op='+';
    for(int i=0;i<=static_cast<int>(s.size());++i){
        char c=i==static_cast<int>(s.size())?'+':s[i];
        if(i<static_cast<int>(s.size())&&isdigit(static_cast<unsigned char>(c))){num=num*10+c-'0';continue;}
        if(i<static_cast<int>(s.size())&&c==' ')continue;
        if(op=='+')st.push_back(num);else if(op=='-')st.push_back(-num);
        else if(op=='*')st.back()*=num;else if(op=='/')st.back()/=num;
        op=c;num=0;
    }
    return accumulate(st.begin(),st.end(),0LL);
}`),
  stringProblem('integer-to-roman', 'Integer to Roman', 'medium', 'Convert an integer from 1 through 3999 into its Roman numeral representation.', 'num=1994', '"MCMXCIV"', 'Greedy subtraction uses the largest Roman value that fits, including the six subtractive pairs.', ['List values and symbols in descending order, including 900, 400, 90, 40, 9, and 4.', 'For each value, append its symbol while the number is at least that value.', 'Subtract the value each time.'], 'O(1)', 'O(1)', `string intToRoman(int num) {
    vector<pair<int,string>> v={{1000,"M"},{900,"CM"},{500,"D"},{400,"CD"},{100,"C"},{90,"XC"},{50,"L"},{40,"XL"},{10,"X"},{9,"IX"},{5,"V"},{4,"IV"},{1,"I"}};
    string out;for(auto&[value,symbol]:v)while(num>=value){out+=symbol;num-=value;}return out;
}`),
  stringProblem('zigzag-conversion', 'Zigzag Conversion', 'medium', 'Write a string in a zigzag across a given number of rows, then read row by row.', 's="PAYPALISHIRING", numRows=3', '"PAHNAPLSIIGYIR"', 'A row index moves down and then up between the first and last rows.', ['Handle one row as an unchanged string.', 'Create one output string per row.', 'Traverse characters while switching direction at the top and bottom row.', 'Concatenate rows in order.'], 'O(n)', 'O(n)', `string convert(string s,int numRows) {
    if(numRows==1||numRows>=static_cast<int>(s.size()))return s;
    vector<string> rows(numRows);int row=0,dir=1;
    for(char c:s){rows[row].push_back(c);if(row==0)dir=1;else if(row==numRows-1)dir=-1;row+=dir;}
    string out;for(string& x:rows)out+=x;return out;
}`),
];

const stringMatchingLesson: DSATopic = {
  id: 'string-matching-algorithms',
  slug: 'string-matching-algorithms',
  title: 'String Matching: KMP, Z-Algorithm, and Rabin–Karp',
  type: 'lesson',
  difficulty: 'hard',
  introduction: 'String matching asks where a pattern occurs inside a text. The naive approach compares at every possible start; KMP, the Z-algorithm, and Rabin–Karp reuse information to avoid repeating work.',
  theory: `**Naive search:** Try each possible start and compare characters. It is O(nm) in the worst case, but is easy to implement and often adequate for short inputs.\n\n**KMP / LPS (longest proper prefix that is also a suffix):** For each pattern prefix, LPS records how many initial characters also match the suffix. On a mismatch, use that border length to shift the pattern without rechecking text characters already known to match. Build LPS in O(m), then scan the text in O(n), for O(n+m) total.\n\n**Z-algorithm:** z[i] is the length of the longest substring starting at i that matches the string's prefix. Maintain a rightmost matching interval [left,right] and reuse its known matches. For pattern search, compute Z on pattern + separator + text; any text position with Z equal to pattern length is a match. O(n+m).\n\n**Rabin–Karp:** Compare a rolling numeric hash of each text window with the pattern hash. Update a window hash in O(1) when it slides. Hash equality is only a candidate because collisions exist, so verify the actual substring (or use multiple independent moduli for lower collision probability). Expected O(n+m), worst O(nm) if many collisions trigger verification.\n\nUse KMP for deterministic worst-case guarantees, Z when prefix-match lengths are useful throughout a string, and Rabin–Karp for many same-length pattern comparisons or rolling-window fingerprints.`,
  complexity: { time: 'KMP and Z: O(n+m); Rabin–Karp: expected O(n+m)', space: 'O(m) or O(n+m), depending on the algorithm' },
  codeExamples: [
    {
      title: 'KMP prefix function and occurrence indexes',
      language: 'cpp',
      code: `vector<int> prefixFunction(const string& p) {
    vector<int> lps(p.size());
    for (int i = 1, j = 0; i < static_cast<int>(p.size()); ++i) {
        while (j > 0 && p[i] != p[j]) j = lps[j - 1];
        if (p[i] == p[j]) ++j;
        lps[i] = j;
    }
    return lps;
}

vector<int> kmpSearch(const string& text, const string& pattern) {
    vector<int> matches;
    if (pattern.empty()) return matches;
    vector<int> lps = prefixFunction(pattern);
    for (int i = 0, j = 0; i < static_cast<int>(text.size()); ++i) {
        while (j > 0 && text[i] != pattern[j]) j = lps[j - 1];
        if (text[i] == pattern[j]) ++j;
        if (j == static_cast<int>(pattern.size())) {
            matches.push_back(i - j + 1);
            j = lps[j - 1];
        }
    }
    return matches;
}`,
      explanation: 'The prefix function tells KMP how far the pattern can fall back after a mismatch. Reset j to lps[j-1] after each match so overlapping occurrences are found.',
    },
    {
      title: 'Z-function',
      language: 'cpp',
      code: `vector<int> zFunction(const string& s) {
    int n = static_cast<int>(s.size());
    vector<int> z(n);
    for (int i = 1, left = 0, right = 0; i < n; ++i) {
        if (i <= right) z[i] = min(right - i + 1, z[i - left]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) ++z[i];
        if (i + z[i] - 1 > right) { left = i; right = i + z[i] - 1; }
    }
    return z;
}`,
      explanation: 'The [left,right] interval is the rightmost substring known to match the prefix. Reuse its Z-values instead of starting each comparison from zero.',
    },
    {
      title: 'Rabin–Karp rolling hash with collision verification',
      language: 'cpp',
      code: `vector<int> rabinKarp(const string& text, const string& pattern) {
    const long long base = 257, mod = 1000000007;
    int n = text.size(), m = pattern.size();
    vector<int> matches;
    if (m == 0 || m > n) return matches;
    long long power = 1, target = 0, window = 0;
    for (int i = 0; i < m; ++i) {
        target = (target * base + static_cast<unsigned char>(pattern[i])) % mod;
        window = (window * base + static_cast<unsigned char>(text[i])) % mod;
        if (i + 1 < m) power = power * base % mod;
    }
    for (int start = 0; start + m <= n; ++start) {
        if (window == target && text.compare(start, m, pattern) == 0) matches.push_back(start);
        if (start + m < n) {
            window = (window - static_cast<unsigned char>(text[start]) * power % mod + mod) % mod;
            window = (window * base + static_cast<unsigned char>(text[start + m])) % mod;
        }
    }
    return matches;
}`,
      explanation: 'The rolling hash removes the outgoing character, shifts the remaining digits by multiplying by base, and adds the incoming character. The substring comparison protects correctness if hashes collide.',
    },
  ],
  commonMistakes: ['Using an LPS fallback of j-1 rather than lps[j-1], which can skip valid matches.', 'Forgetting to reset j after a full KMP match, which misses overlapping occurrences.', 'Treating equal rolling hashes as proof of equal strings without collision handling.', 'Using a separator in a Z concatenation that may also appear in the input.'],
  revisionNotes: ['KMP uses LPS to avoid rechecking text: deterministic O(n+m).', 'Z[i] is the prefix-match length at position i; maintain a rightmost Z-box.', 'Rabin–Karp slides a rolling hash in O(1) per shift and must account for collisions.'],
  interviewQuestions: [
    { question: 'What does the KMP LPS value at index i mean?', answer: 'It is the length of the longest proper prefix of pattern[0..i] that is also a suffix of pattern[0..i]. It gives the next safe pattern position after a mismatch.', difficulty: 'medium' },
    { question: 'Why can Rabin–Karp have O(nm) worst-case time?', answer: 'If many different substrings collide with the pattern hash, each candidate requires an O(m) verification. With few collisions, expected time remains linear in text plus pattern length.', difficulty: 'hard' },
  ],
  keyTakeaways: ['Pattern matching algorithms gain speed by reusing prefix or hash information rather than restarting each comparison from scratch.'],
};

export const stringsSection: DSASection = {
  id: 'strings-basic',
  slug: 'strings-basic',
  title: 'Strings [Basic and Medium]',
  description: 'String manipulation problems covering character frequency, sliding window, palindromes, and classic string algorithms.',
  icon: '"',
  color: 'from-teal-500 to-cyan-600',
  subsections: [
    {
      id: 'strings-theory',
      title: 'Theory',
      topics: [
        {
          id: 'strings-basic-theory',
          slug: 'strings-basic-theory',
          title: 'Strings — Theory (Read This First)',
          type: 'lesson',
          difficulty: 'easy',
          introduction: `\`std::string\` in C++ behaves a lot like a \`vector<char>\` — a **contiguous, indexable sequence of characters**, so most array techniques (two pointers, sliding window, prefix sums) apply to strings exactly the same way. The difference is convenience: strings support \`+\` concatenation, \`==\` comparison, and substring extraction directly. Why this matters: a huge fraction of "hard" string problems are really an array technique wearing a string costume. Real-world usage: text search (Ctrl+F), autocomplete, DNA sequence matching, log parsing, and compiler tokenizing are all built on these exact primitives.`,
          theory: `**Core syntax reference:**\n- \`s.size()\` / \`s.length()\` — number of characters (identical, either works).\n- \`s[i]\` — character at index i (0-based), no bounds checking; \`s.at(i)\` is the same but throws on out-of-range.\n- \`s.substr(start, len)\` — returns a **new** string of len characters from start; omit len to go to the end. Each call allocates — avoid in tight loops.\n- \`s + t\` / \`s += t\` — concatenation, also allocates a new string.\n- \`s == t\`, \`s < t\` — == is exact equality; < is lexicographic (dictionary) order, character by character.\n- \`s.find(t)\` — index of the first occurrence of t in s, or the special constant \`string::npos\` if not found (never compare its result to -1 — npos is a huge unsigned value, not -1).\n- \`reverse(s.begin(), s.end())\` and \`sort(s.begin(), s.end())\` — in-place, from \`<algorithm>\`.\n- \`s[i] - '0'\` — converts a digit character like '7' to the integer 7, because digit characters '0'-'9' have consecutive character codes.\n- \`s.push_back(c)\` / \`s += c\` — append one character.\n- \`to_string(n)\` / \`stoi(s)\` — number ↔ string conversions.\n\n**Recurring string-problem flavors:**\n1. **Pattern matching** — does needle appear inside haystack? Brute force is O(n·m): try every starting position, compare characters until mismatch or full match.\n2. **Palindrome checks** — two pointers from both ends, moving inward, comparing as they go.\n3. **Anagram/frequency problems** — same characters, different order; use a fixed 26-size counter array (or hash map) — increment for one string, decrement for the other, valid if all counts return to zero.\n4. **Substring/window problems** — longest/shortest substring satisfying a condition; this is sliding window (see the Sliding Window theory) wearing a string costume.\n5. **Parsing/building** — converting between string and number representations, splitting on delimiters.\n\n**Why brute-force substring search is O(n·m):** for each of the (n - m + 1) possible starting positions, you may compare up to m characters before a mismatch. For very large inputs, KMP or Rabin-Karp bring this down to O(n + m), but brute force is the correct first tool and usually fits within typical constraints.`,
          codeExamples: [
            { title: 'Simple: check palindrome', language: 'cpp', code: `bool isPalindrome(string s) {\n    int left = 0, right = (int)s.size() - 1;\n    while (left < right) {\n        if (s[left] != s[right]) return false;\n        left++; right--;\n    }\n    return true;\n}`, explanation: 'Classic two-pointer opposite-ends pattern applied directly to a string.' },
            { title: 'Practical: anagram check with a frequency counter', language: 'cpp', code: `bool isAnagram(string s, string t) {\n    if (s.size() != t.size()) return false;\n    vector<int> count(26, 0);\n    for (char c : s) count[c - 'a']++;      // 'a'-'a'=0 ... 'z'-'a'=25, maps letters to indices 0-25\n    for (char c : t) count[c - 'a']--;\n    for (int c : count) if (c != 0) return false;\n    return true;\n}`, explanation: 'One counter array shared by both strings — if they are true anagrams, every count returns exactly to zero.' },
            { title: 'Industry-style: brute-force substring search (LeetCode 28 shape)', language: 'cpp', code: `int strStr(string haystack, string needle) {\n    int n = haystack.size(), m = needle.size();\n    for (int i = 0; i <= n - m; i++) {\n        int j = 0;\n        while (j < m && haystack[i + j] == needle[j]) j++;\n        if (j == m) return i;   // matched all of needle\n    }\n    return -1;\n}`, explanation: 'This is the same core loop used inside real text-search / log-scanning tools before they graduate to KMP/Rabin-Karp for very large inputs.', dryRun: 'haystack="sadbutsad", needle="sad" -> i=0: compare s,a,d all match, j reaches 3==m -> return 0' },
          ],
          commonMistakes: [
            'Indexing s[i] without checking i < s.size() first — out-of-bounds access on std::string is undefined behavior.',
            'Calling .substr() repeatedly inside a loop — each call allocates a new string, turning an O(n) algorithm into O(n^2).',
            's.size() - 1 on an empty string underflows (size_t is unsigned) to a huge number — guard empty strings first.',
            'Comparing s.find(t) to -1 instead of string::npos — find never returns -1.',
            'Forgetting case sensitivity: \'A\' != \'a\' — lowercase everything first if the problem is case-insensitive.',
          ],
          revisionNotes: [
            'std::string ≈ vector<char> — array techniques (two pointer, sliding window, prefix sum) apply directly.',
            'substr/concatenation allocate — avoid in hot loops; prefer index-based comparisons.',
            'string::npos, not -1, is what .find() returns on failure.',
            'Brute-force substring search: O(n*m); KMP/Rabin-Karp: O(n+m) for large inputs.',
          ],
          interviewQuestions: [
            { question: 'Why is calling .substr() inside a loop a performance red flag?', answer: 'Each call to .substr() allocates and copies a brand-new string of the requested length. If done once per iteration of an O(n) loop, and each substring can be up to O(n) long, the total work becomes O(n^2) instead of O(n) — often the actual cause of a "TLE" (time limit exceeded) on string problems that look O(n) at a glance.', difficulty: 'medium' },
            { question: 'How would you check if two strings are anagrams without extra space proportional to the alphabet?', answer: 'Sort both strings and compare for equality (O(n log n) time, O(1) extra space beyond the sort itself) — a valid alternative to the O(n) frequency-counter approach when minimizing auxiliary space matters more than time.', difficulty: 'easy' },
          ],
          keyTakeaways: ['A string is an indexable char sequence — reuse two-pointer and sliding-window thinking directly.', 'Prefer index math over repeated substr()/concatenation in performance-sensitive loops.'],
        },
        stringMatchingLesson,
      ],
    },
    {
      id: 'basic-string-problems',
      title: 'Basic/Easy String Problems',
      topics: [
        {
          id: 'longest-common-prefix',
          slug: 'longest-common-prefix',
          title: 'Longest Common Prefix',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'String',
          conceptsRequired: ['strings'],
          leetcodeUrl: 'https://leetcode.com/problems/longest-common-prefix/',
          approaches: [
            {
              name: 'Vertical Scanning',
              intuition: 'Compare characters column by column. Stop when mismatch found or any string ends.',
              steps: ['For each position i of strs[0]: compare strs[0][i] with strs[j][i] for all j.', 'If mismatch or out of bounds: return strs[0][0..i-1].'],
              complexity: { time: 'O(S) where S = total chars', space: 'O(1)' },
              code: `string longestCommonPrefix(vector<string>& strs) {
    if (strs.empty()) return "";
    for (int i = 0; i < strs[0].size(); i++)
        for (int j = 1; j < strs.size(); j++)
            if (i >= strs[j].size() || strs[j][i] != strs[0][i])
                return strs[0].substr(0, i);
    return strs[0];
}`,
            },
          ],
          hints: ['Compare character by character across all strings simultaneously.', 'Stop at the first mismatch in any string.', 'Return the prefix of the first string up to (not including) the mismatch.'],
          solution: `string longestCommonPrefix(vector<string>&s){if(s.empty())return"";for(int i=0;i<(int)s[0].size();i++)for(int j=1;j<(int)s.size();j++)if(i>=(int)s[j].size()||s[j][i]!=s[0][i])return s[0].substr(0,i);return s[0];}`,
        },
        {
          id: 'isomorphic-strings',
          slug: 'isomorphic-strings',
          title: 'Isomorphic Strings',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Hashing',
          conceptsRequired: ['strings', 'hash map'],
          leetcodeUrl: 'https://leetcode.com/problems/isomorphic-strings/',
          approaches: [
            {
              name: 'Bidirectional Character Mapping',
              intuition: 'Maintain two maps: s→t and t→s. For each pair (s[i], t[i]), check consistency both ways.',
              steps: ['For each i: if s[i] already maps to a different t[i]: return false. If t[i] already maps to a different s[i]: return false.', 'Update both maps. Return true.'],
              complexity: { time: 'O(N)', space: 'O(1) (max 256 chars)' },
              code: `bool isIsomorphic(string s, string t) {
    unordered_map<char,char> st, ts;
    for (int i = 0; i < s.size(); i++) {
        if (st.count(s[i]) && st[s[i]] != t[i]) return false;
        if (ts.count(t[i]) && ts[t[i]] != s[i]) return false;
        st[s[i]] = t[i];
        ts[t[i]] = s[i];
    }
    return true;
}`,
            },
          ],
          hints: ['Maintain two maps: one for s→t and one for t→s.', 'Both mappings must be consistent — one-to-one correspondence.', 'Two different characters in s cannot map to the same character in t.'],
          solution: `bool isIsomorphic(string s,string t){unordered_map<char,char>st,ts;for(int i=0;i<(int)s.size();i++){if(st.count(s[i])&&st[s[i]]!=t[i])return false;if(ts.count(t[i])&&ts[t[i]]!=s[i])return false;st[s[i]]=t[i];ts[t[i]]=s[i];}return true;}`,
        },
        {
          id: 'check-anagram',
          slug: 'check-anagram',
          title: 'Check if Two Strings are Anagrams',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Frequency Count',
          conceptsRequired: ['strings', 'hashing'],
          leetcodeUrl: 'https://leetcode.com/problems/valid-anagram/',
          approaches: [
            {
              name: 'Frequency Array',
              intuition: 'Count character frequencies in s, decrement for t. If any frequency is non-zero at the end, not anagrams.',
              steps: ['If lengths differ: return false.', 'freq[26] array: increment for s, decrement for t.', 'If all freq[i]==0: anagram.'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    int freq[26] = {};
    for (char c : s) freq[c - 'a']++;
    for (char c : t) freq[c - 'a']--;
    for (int f : freq) if (f != 0) return false;
    return true;
}`,
            },
          ],
          hints: ['Anagrams have identical character frequency distributions.', 'Use a size-26 array for lowercase letters.', 'Alternatively, sort both strings and compare — O(N log N).'],
          solution: `bool isAnagram(string s,string t){if(s.size()!=t.size())return false;int f[26]={};for(char c:s)f[c-'a']++;for(char c:t)f[c-'a']--;for(int x:f)if(x)return false;return true;}`,
        },
        ...basicStringChecklistProblems,
        ...advancedStringChecklistProblems.filter((topic) => topic.difficulty === 'easy'),
      ],
    },
    {
      id: 'medium-string-problems',
      title: 'Medium String Problems',
      topics: [
        {
          id: 'roman-to-integer',
          slug: 'roman-to-integer',
          title: 'Roman to Integer',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'String / Greedy',
          conceptsRequired: ['strings', 'hash map'],
          leetcodeUrl: 'https://leetcode.com/problems/roman-to-integer/',
          approaches: [
            {
              name: 'Right-to-Left Scan with Subtraction Rule',
              intuition: 'Scan right to left. If current value < previous value (e.g., I before V), subtract it. Otherwise add it.',
              steps: ['Map each Roman symbol to its value.', 'Scan from right. If val[s[i]] < val[s[i+1]]: subtract. Else: add.', 'Return total.'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `int romanToInt(string s) {
    unordered_map<char,int> val = {{'I',1},{'V',5},{'X',10},{'L',50},{'C',100},{'D',500},{'M',1000}};
    int res = val[s.back()];
    for (int i = s.size() - 2; i >= 0; i--) {
        if (val[s[i]] < val[s[i+1]]) res -= val[s[i]];
        else res += val[s[i]];
    }
    return res;
}`,
            },
          ],
          hints: ['If a smaller value precedes a larger value (e.g., IV), subtract it.', 'Scan right to left so you always know the "next" value.', 'Start the total with the last character value.'],
          solution: `int romanToInt(string s){unordered_map<char,int>v={{'I',1},{'V',5},{'X',10},{'L',50},{'C',100},{'D',500},{'M',1000}};int r=v[s.back()];for(int i=s.size()-2;i>=0;i--)v[s[i]]<v[s[i+1]]?r-=v[s[i]]:r+=v[s[i]];return r;}`,
        },
        {
          id: 'string-to-atoi',
          slug: 'string-to-atoi',
          title: 'String to Integer (atoi)',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'String Parsing',
          conceptsRequired: ['strings', 'math'],
          leetcodeUrl: 'https://leetcode.com/problems/string-to-integer-atoi/',
          approaches: [
            {
              name: 'Careful State Machine',
              intuition: 'Skip leading whitespace, handle optional sign, read digits, clamp to INT_MIN/INT_MAX on overflow.',
              steps: ['Skip leading spaces.', 'Read optional + or -.', 'Read digits, building number (check overflow before adding each digit).', 'Return sign * min(number, INT_MAX).'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `int myAtoi(string s) {
    int i = 0, n = s.size(), sign = 1;
    long res = 0;
    while (i < n && s[i] == ' ') i++;
    if (i < n && (s[i] == '+' || s[i] == '-')) {
        if (s[i] == '-') sign = -1;
        i++;
    }
    while (i < n && isdigit(s[i])) {
        res = res * 10 + (s[i++] - '0');
        if (res * sign > INT_MAX) return INT_MAX;
        if (res * sign < INT_MIN) return INT_MIN;
    }
    return sign * res;
}`,
            },
          ],
          hints: ['Follow 4 steps: skip spaces, read sign, read digits, clamp.', 'Use long long to detect overflow before it happens.', 'Stop as soon as a non-digit is encountered.'],
          solution: `int myAtoi(string s){int i=0,n=s.size(),sign=1;long r=0;while(i<n&&s[i]==' ')i++;if(i<n&&(s[i]=='+'||s[i]=='-')){if(s[i]=='-')sign=-1;i++;}while(i<n&&isdigit(s[i])){r=r*10+(s[i++]-'0');if(r*sign>INT_MAX)return INT_MAX;if(r*sign<(long)INT_MIN)return INT_MIN;}return sign*r;}`,
        },
        {
          id: 'count-substrings',
          slug: 'count-substrings',
          title: 'Count Palindromic Substrings',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Expand Around Center',
          conceptsRequired: ['strings', 'two pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/palindromic-substrings/',
          approaches: [
            {
              name: 'Expand Around Center',
              intuition: 'Every palindrome has a center. Expand from each possible center (2n-1 centers for odd and even length palindromes) and count valid palindromes.',
              steps: ['For each center (odd: i,i and even: i,i+1): expand while chars match.', 'Count each valid expansion.'],
              complexity: { time: 'O(N²)', space: 'O(1)' },
              code: `int countSubstrings(string s) {
    int n = s.size(), count = 0;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { count++; l--; r++; }
    };
    for (int i = 0; i < n; i++) { expand(i, i); expand(i, i+1); }
    return count;
}`,
            },
          ],
          hints: ['There are 2n-1 possible palindrome centers (n odd, n-1 even).', 'Expand from each center while characters match.', 'Each valid expansion contributes 1 to the count.'],
          solution: `int countSubstrings(string s){int n=s.size(),cnt=0;auto ex=[&](int l,int r){while(l>=0&&r<n&&s[l]==s[r]){cnt++;l--;r++;}};for(int i=0;i<n;i++){ex(i,i);ex(i,i+1);}return cnt;}`,
        },
        {
          id: 'longest-palindromic-substring',
          slug: 'longest-palindromic-substring',
          title: 'Longest Palindromic Substring',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Expand Around Center',
          conceptsRequired: ['strings', 'two pointers', 'dynamic programming'],
          leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-substring/',
          approaches: [
            {
              name: 'Expand Around Center',
              intuition: 'For each center, expand outward while characters match. Track the start and length of the longest palindrome found.',
              steps: ['For each center (2n-1 total): expand until mismatch.', 'If this palindrome length > best: update start and maxLen.', 'Return s.substr(start, maxLen).'],
              complexity: { time: 'O(N²)', space: 'O(1)' },
              code: `string longestPalindrome(string s) {
    int n = s.size(), start = 0, maxLen = 1;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
        if (r - l - 1 > maxLen) { maxLen = r - l - 1; start = l + 1; }
    };
    for (int i = 0; i < n; i++) { expand(i, i); expand(i, i+1); }
    return s.substr(start, maxLen);
}`,
            },
          ],
          hints: ['Expand from every possible center.', 'After the while loop, l and r are one step past the palindrome boundaries.', 'Length = r - l - 1, start = l + 1.'],
          solution: `string longestPalindrome(string s){int n=s.size(),st=0,ml=1;auto ex=[&](int l,int r){while(l>=0&&r<n&&s[l]==s[r]){l--;r++;}if(r-l-1>ml){ml=r-l-1;st=l+1;}};for(int i=0;i<n;i++){ex(i,i);ex(i,i+1);}return s.substr(st,ml);}`,
        },
        ...advancedStringChecklistProblems.filter((topic) => topic.difficulty !== 'easy'),
      ],
    },
  ],
};
