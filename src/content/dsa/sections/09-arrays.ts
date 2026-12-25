import type { DSASection, DSATopic } from '@/types/dsa';

const arrayProblem = (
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
  pattern: 'Array traversal and in-place operations',
  problemStatement: statement,
  examples: [{ input, output }],
  approaches: [{ name: 'Direct array algorithm', intuition, steps, complexity: { time, space }, code }],
  hints: steps,
  solution: code,
  solutionExplanation: 'Follow the ordered steps to maintain the required array state; the code implements the same sequence.',
  leetcodeUrl: `https://leetcode.com/problems/${id}/`,
  keyTakeaways: [intuition],
});

const basicArrayChecklistProblems: DSATopic[] = [
  arrayProblem('remove-element', 'Remove Element', 'easy', 'Remove every occurrence of val in place and return the number of remaining elements; the order may change.', 'nums=[3,2,2,3], val=3', '2; the first two values are [2,2]', 'A write pointer marks the next position for a value that should stay.', ['Set write=0.', 'Scan every value.', 'When it differs from val, copy it to nums[write] and increment write.', 'Return write.'], 'O(n)', 'O(1)', `int removeElement(vector<int>& nums, int val) {
    int write = 0;
    for (int x : nums) if (x != val) nums[write++] = x;
    return write;
}`),
  arrayProblem('plus-one', 'Plus One', 'easy', 'The array stores a nonnegative integer with one digit per element. Add one and return the resulting digits.', '[1,2,9]', '[1,3,0]', 'Carry only travels left through trailing nines; if it passes the first digit, prepend 1.', ['Start at the last digit.', 'If the digit is below 9, increment it and return.', 'Otherwise set it to 0 and continue left.', 'If every digit was 9, insert a leading 1.'], 'O(n)', 'O(1) extra (excluding returned growth)', `vector<int> plusOne(vector<int>& digits) {
    for (int i = static_cast<int>(digits.size()) - 1; i >= 0; --i) {
        if (digits[i] < 9) { ++digits[i]; return digits; }
        digits[i] = 0;
    }
    digits.insert(digits.begin(), 1);
    return digits;
}`),
  arrayProblem('find-pivot-index', 'Find Pivot Index', 'easy', 'Return an index whose left-side sum equals its right-side sum, or -1 if none exists.', '[1,7,3,6,5,6]', '3', 'At each index, rightSum equals total minus leftSum minus the current value.', ['Compute the total sum.', 'Set leftSum=0.', 'For each index, compare leftSum with total-leftSum-nums[i].', 'Return the first match; otherwise add nums[i] to leftSum.', 'Return -1 if no index matches.'], 'O(n)', 'O(1)', `int pivotIndex(vector<int>& nums) {
    long long total = accumulate(nums.begin(), nums.end(), 0LL), left = 0;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        if (left == total - left - nums[i]) return i;
        left += nums[i];
    }
    return -1;
}`),
  arrayProblem('running-sum-of-1d-array', 'Running Sum of 1d Array', 'easy', 'Return an array where each position is the sum of the original values from index 0 through that position.', '[1,2,3,4]', '[1,3,6,10]', 'The running total at index i is the previous prefix plus the current value.', ['Initialize the prefix with the first value.', 'For each later index, add its value to the preceding prefix.', 'Return the updated array.'], 'O(n)', 'O(1) extra', `vector<int> runningSum(vector<int>& nums) {
    for (int i = 1; i < static_cast<int>(nums.size()); ++i) nums[i] += nums[i - 1];
    return nums;
}`),
  arrayProblem('find-the-highest-altitude', 'Find the Highest Altitude', 'easy', 'A biker starts at altitude 0; gain[i] is the altitude change on the next segment. Return the highest altitude reached.', 'gain=[-5,1,5,0,-7]', '1', 'A prefix sum gives each reached altitude; include the starting altitude 0 in the maximum.', ['Set altitude=0 and best=0.', 'Add each gain to altitude.', 'Update best after every segment.', 'Return best.'], 'O(n)', 'O(1)', `int largestAltitude(vector<int>& gain) {
    int altitude = 0, best = 0;
    for (int change : gain) { altitude += change; best = max(best, altitude); }
    return best;
}`),
  arrayProblem('range-sum-query-immutable', 'Range Sum Query – Immutable', 'easy', 'Preprocess an integer array so each inclusive range-sum query [left,right] can be answered efficiently.', 'nums=[-2,0,3,-5,2,-1], sumRange(0,2)', '1', 'A prefix sum lets a range sum be found by subtracting the sum before its left endpoint.', ['Build prefix[0]=0 and prefix[i+1]=prefix[i]+nums[i].', 'For query [l,r], return prefix[r+1]-prefix[l].'], 'O(n) build, O(1) per query', 'O(n)', `class NumArray {
    vector<long long> prefix;
public:
    NumArray(vector<int>& nums) : prefix(nums.size() + 1, 0) {
        for (int i = 0; i < static_cast<int>(nums.size()); ++i) prefix[i + 1] = prefix[i] + nums[i];
    }
    int sumRange(int left, int right) { return static_cast<int>(prefix[right + 1] - prefix[left]); }
}`),
];

const advancedArrayChecklistProblems: DSATopic[] = [
  arrayProblem('product-of-array-except-self', 'Product of Array Except Self', 'medium', 'Return output[i] as the product of every nums[j] where j differs from i, without division.', '[1,2,3,4]', '[24,12,8,6]', 'The product excluding i is the product to its left multiplied by the product to its right.', ['Sweep left to right, writing each position’s prefix product.', 'Sweep right to left with a suffix accumulator.', 'Multiply each stored prefix by the current suffix.'], 'O(n)', 'O(1) extra excluding output', `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size(); vector<int> out(n, 1);
    for (int i = 1; i < n; ++i) out[i] = out[i - 1] * nums[i - 1];
    int suffix = 1;
    for (int i = n - 1; i >= 0; --i) { out[i] *= suffix; suffix *= nums[i]; }
    return out;
}`),
  arrayProblem('contiguous-array', 'Contiguous Array', 'medium', 'Return the maximum length of a contiguous subarray containing the same number of 0s and 1s.', '[0,1,0]', '2', 'Map 0 to -1; a balanced subarray has equal prefix sums at its two boundaries.', ['Set the running balance to 0 and store its first index as -1.', 'For each value, add +1 for 1 or -1 for 0.', 'If the balance was seen, update length using its earliest index; otherwise record this index.'], 'O(n)', 'O(n)', `int findMaxLength(vector<int>& nums) {
    unordered_map<int, int> first{{0, -1}};
    int balance = 0, best = 0;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        balance += nums[i] ? 1 : -1;
        if (first.count(balance)) best = max(best, i - first[balance]);
        else first[balance] = i;
    }
    return best;
}`),
  arrayProblem('subarray-sums-divisible-by-k', 'Subarray Sums Divisible by K', 'medium', 'Count nonempty subarrays whose sum is divisible by k.', 'nums=[4,5,0,-2,-3,1], k=5', '7', 'Two prefix sums with the same remainder differ by a multiple of k.', ['Initialize remainder frequency with remainder 0 seen once.', 'Update the prefix sum and normalize its remainder into [0,k).', 'Add the frequency of that remainder to the answer, then increment it.'], 'O(n)', 'O(k)', `int subarraysDivByK(vector<int>& nums, int k) {
    vector<int> freq(k); freq[0] = 1;
    int rem = 0, answer = 0;
    for (int x : nums) {
        rem = ((rem + x) % k + k) % k;
        answer += freq[rem]++;
    }
    return answer;
}`),
  arrayProblem('corporate-flight-bookings', 'Corporate Flight Bookings', 'medium', 'Each booking adds seats to an inclusive range of flights. Return seats booked on every flight.', 'bookings=[[1,2,10],[2,3,20],[2,5,25]], n=5', '[10,55,45,25,25]', 'A difference array records only the start and the position immediately after the end; a prefix sum reconstructs totals.', ['For each [first,last,seats], add seats at first-1 and subtract at last.', 'Prefix-sum the difference array.', 'Return the first n values.'], 'O(n+m)', 'O(n)', `vector<int> corpFlightBookings(vector<vector<int>>& bookings, int n) {
    vector<int> diff(n + 1);
    for (auto& b : bookings) { diff[b[0] - 1] += b[2]; if (b[1] < n) diff[b[1]] -= b[2]; }
    vector<int> answer(n); int running = 0;
    for (int i = 0; i < n; ++i) answer[i] = running += diff[i];
    return answer;
}`),
  arrayProblem('car-pooling', 'Car Pooling', 'medium', 'Determine whether one vehicle can pick up and drop off all passengers without exceeding capacity.', 'trips=[[2,1,5],[3,3,7]], capacity=4', 'false', 'Passenger count changes only at pickup and drop-off locations, so a prefix sum over location events tracks occupancy.', ['Add passenger count at each pickup location.', 'Subtract it at each drop-off location.', 'Scan locations in order and fail if occupancy exceeds capacity.'], 'O(n+L)', 'O(L)', `bool carPooling(vector<vector<int>>& trips, int capacity) {
    vector<int> change(1001);
    for (auto& t : trips) { change[t[1]] += t[0]; change[t[2]] -= t[0]; }
    int passengers = 0;
    for (int x : change) { passengers += x; if (passengers > capacity) return false; }
    return true;
}`),
  arrayProblem('maximum-sum-circular-subarray', 'Maximum Sum Circular Subarray', 'medium', 'Find the maximum sum of a nonempty subarray in a circular array.', '[5,-3,5]', '10', 'The best circular segment is either an ordinary maximum subarray or the total sum minus a minimum subarray.', ['Run Kadane’s recurrence to get maxSub and minSub, while summing all values.', 'If maxSub is negative, all values are negative; return maxSub.', 'Otherwise return max(maxSub,total-minSub).'], 'O(n)', 'O(1)', `int maxSubarraySumCircular(vector<int>& a) {
    int total = 0, maxEnd = 0, minEnd = 0, maxSub = a[0], minSub = a[0];
    for (int x : a) {
        maxEnd = max(x, maxEnd + x); maxSub = max(maxSub, maxEnd);
        minEnd = min(x, minEnd + x); minSub = min(minSub, minEnd); total += x;
    }
    return maxSub < 0 ? maxSub : max(maxSub, total - minSub);
}`),
  arrayProblem('maximum-absolute-sum-of-any-subarray', 'Maximum Absolute Sum of Any Subarray', 'medium', 'Return the largest absolute sum among all nonempty subarrays.', '[1,-3,2,3,-4]', '5', 'Track both maximum and minimum subarray sums; the largest absolute value is max(maxSub,-minSub).', ['Initialize maxEnding, minEnding, maxSub, and minSub from the first value.', 'For each value, extend or restart both the maximum and minimum ending sums.', 'Return max(maxSub,-minSub).'], 'O(n)', 'O(1)', `int maxAbsoluteSum(vector<int>& nums) {
    int maxEnd = 0, minEnd = 0, maxSub = 0, minSub = 0;
    for (int x : nums) {
        maxEnd = max(0, maxEnd + x); maxSub = max(maxSub, maxEnd);
        minEnd = min(0, minEnd + x); minSub = min(minSub, minEnd);
    }
    return max(maxSub, -minSub);
}`),
  arrayProblem('k-concatenation-maximum-sum', 'K-Concatenation Maximum Sum', 'hard', 'Concatenate an array k times and return the maximum subarray sum modulo 1,000,000,007.', 'arr=[1,2], k=3', '9', 'A maximum segment spans at most the first and last copies plus all middle copies when the total sum is positive.', ['Compute the best subarray on one copy and on two copies.', 'If k=1, use the one-copy result.', 'Otherwise add max(0,sum(arr))*(k-2) to the two-copy result.', 'Take modulo 1,000,000,007.'], 'O(n)', 'O(1)', `int kConcatenationMaxSum(vector<int>& a, int k) {
    const long long mod = 1000000007;
    long long sum = 0, cur = 0, one = 0;
    for (int x : a) { sum += x; cur = max(0LL, cur + x); one = max(one, cur); }
    if (k == 1) return one % mod;
    cur = 0; long long two = 0;
    for (int pass = 0; pass < 2; ++pass)
        for (int x : a) { cur = max(0LL, cur + x); two = max(two, cur); }
    long long result = two + max(0LL, sum) * (k - 2LL);
    return result % mod;
}`),
  arrayProblem('transpose-matrix', 'Transpose Matrix', 'easy', 'Return the transpose of a matrix by swapping rows and columns.', '[[1,2,3],[4,5,6]]', '[[1,4],[2,5],[3,6]]', 'The value at row r, column c in the original becomes row c, column r in the result.', ['Allocate a matrix with dimensions columns by rows.', 'Copy matrix[r][c] to answer[c][r].', 'Return the new matrix.'], 'O(r*c)', 'O(r*c)', `vector<vector<int>> transpose(vector<vector<int>>& matrix) {
    int rows = matrix.size(), cols = matrix[0].size();
    vector<vector<int>> out(cols, vector<int>(rows));
    for (int r = 0; r < rows; ++r) for (int c = 0; c < cols; ++c) out[c][r] = matrix[r][c];
    return out;
}`),
  arrayProblem('reshape-the-matrix', 'Reshape the Matrix', 'easy', 'Reshape a matrix to r by c while preserving row-major order; return the original if the element counts differ.', 'mat=[[1,2],[3,4]], r=1, c=4', '[[1,2,3,4]]', 'A flat index maps to old coordinates (i/oldCols,i%oldCols) and new coordinates (i/c,i%c).', ['Check rows*cols equals the original element count.', 'Allocate the target matrix.', 'For each flat index, copy from old row-major position to new row-major position.', 'Return target or the original matrix if sizes differ.'], 'O(m*n)', 'O(r*c)', `vector<vector<int>> matrixReshape(vector<vector<int>>& mat, int r, int c) {
    int m = mat.size(), n = mat[0].size();
    if (m * n != r * c) return mat;
    vector<vector<int>> out(r, vector<int>(c));
    for (int i = 0; i < m * n; ++i) out[i / c][i % c] = mat[i / n][i % n];
    return out;
}`),
  arrayProblem('spiral-matrix-ii', 'Spiral Matrix II', 'medium', 'Generate an n by n matrix filled with values 1 through n² in clockwise spiral order.', 'n=3', '[[1,2,3],[8,9,4],[7,6,5]]', 'Four boundaries describe the unfilled rectangle; after drawing one edge, move that boundary inward.', ['Initialize top, bottom, left, right and value=1.', 'Fill top row, right column, bottom row, and left column in order, checking boundaries.', 'Shrink each boundary after filling it.', 'Stop when the boundaries cross.'], 'O(n²)', 'O(n²) output', `vector<vector<int>> generateMatrix(int n) {
    vector<vector<int>> a(n, vector<int>(n));
    int top=0, bottom=n-1, left=0, right=n-1, value=1;
    while (top<=bottom && left<=right) {
        for(int c=left;c<=right;++c) a[top][c]=value++;
        ++top;
        for(int r=top;r<=bottom;++r) a[r][right]=value++;
        --right;
        if(top<=bottom){for(int c=right;c>=left;--c)a[bottom][c]=value++;--bottom;}
        if(left<=right){for(int r=bottom;r>=top;--r)a[r][left]=value++;++left;}
    }
    return a;
}`),
  arrayProblem('rotate-image', 'Rotate Image', 'medium', 'Rotate an n by n matrix 90 degrees clockwise in place.', '[[1,2,3],[4,5,6],[7,8,9]]', '[[7,4,1],[8,5,2],[9,6,3]]', 'A clockwise rotation equals a transpose followed by reversing each row.', ['Transpose across the main diagonal by swapping a[r][c] with a[c][r] for c>r.', 'Reverse each row.', 'Return the mutated matrix.'], 'O(n²)', 'O(1)', `void rotate(vector<vector<int>>& a) {
    int n = a.size();
    for (int r=0;r<n;++r) for(int c=r+1;c<n;++c) swap(a[r][c],a[c][r]);
    for (auto& row : a) reverse(row.begin(), row.end());
}`),
  arrayProblem('rotate-array', 'Rotate Array', 'medium', 'Rotate an array to the right by k positions in place.', 'nums=[1,2,3,4,5,6,7], k=3', '[5,6,7,1,2,3,4]', 'Three reversals rotate the array without allocating another array.', ['Reduce k modulo n.', 'Reverse the entire array.', 'Reverse the first k values.', 'Reverse the remaining n-k values.'], 'O(n)', 'O(1)', `void rotate(vector<int>& nums,int k) {
    int n=nums.size();if(n==0)return;k%=n;
    reverse(nums.begin(),nums.end());
    reverse(nums.begin(),nums.begin()+k);
    reverse(nums.begin()+k,nums.end());
}`),
  arrayProblem('search-a-2d-matrix', 'Search a 2D Matrix', 'medium', 'Search a matrix whose rows are sorted and whose first element is greater than the last element of the previous row.', 'matrix=[[1,3,5],[7,9,11]], target=9', 'true', 'The matrix is one sorted array when indexed by row-major order.', ['Set binary-search bounds from 0 to rows*cols-1.', 'Convert mid to row=mid/cols and col=mid%cols.', 'Move the bounds according to the compared value.', 'Return true on a match, otherwise false.'], 'O(log(r*c))', 'O(1)', `bool searchMatrix(vector<vector<int>>& a, int target) {
    int rows=a.size(), cols=a[0].size(), lo=0, hi=rows*cols-1;
    while(lo<=hi){int mid=lo+(hi-lo)/2, x=a[mid/cols][mid%cols];
        if(x==target)return true; if(x<target)lo=mid+1;else hi=mid-1;}
    return false;
}`),
  arrayProblem('search-a-2d-matrix-ii', 'Search a 2D Matrix II', 'medium', 'Search a matrix sorted ascending across every row and every column.', 'matrix=[[1,4,7],[2,5,8],[3,6,9]], target=6', 'true', 'Starting at the top-right corner, each comparison eliminates an entire row or column.', ['Start at row 0 and the last column.', 'If the value is too large, move left.', 'If it is too small, move down.', 'Return true on a match, or false when out of bounds.'], 'O(r+c)', 'O(1)', `bool searchMatrix(vector<vector<int>>& a, int target) {
    int r=0, c=static_cast<int>(a[0].size())-1;
    while(r<static_cast<int>(a.size()) && c>=0){
        if(a[r][c]==target)return true;
        if(a[r][c]>target)--c;else ++r;
    }
    return false;
}`),
  arrayProblem('game-of-life', 'Game of Life', 'medium', 'Compute one simultaneous update of Conway’s Game of Life in place.', 'board=[[0,1,0],[0,0,1],[1,1,1],[0,0,0]]', '[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]', 'Encode the next state in a second bit while preserving the current state in the first bit.', ['Count live neighbors using each cell’s least-significant bit.', 'Encode a live survivor as 3 and a dead-to-live birth as 2; a dying live cell remains 1.', 'After all decisions use board[r][c] >>= 1 to commit the next state.'], 'O(r*c)', 'O(1)', `void gameOfLife(vector<vector<int>>& b) {
    int m=b.size(), n=b[0].size();
    for(int r=0;r<m;++r)for(int c=0;c<n;++c){
        int live=0;
        for(int dr=-1;dr<=1;++dr)for(int dc=-1;dc<=1;++dc){
            int nr=r+dr,nc=c+dc;
            if((dr||dc)&&nr>=0&&nr<m&&nc>=0&&nc<n)live+=b[nr][nc]&1;
        }
        if((b[r][c]&1)&&(live==2||live==3))b[r][c]=3;
        if(!(b[r][c]&1)&&live==3)b[r][c]=2;
    }
    for(auto& row:b)for(int& cell:row)cell>>=1;
}`),
  arrayProblem('count-negative-numbers-in-a-sorted-matrix', 'Count Negative Numbers in a Sorted Matrix', 'easy', 'Count negative numbers in a matrix sorted in non-increasing order by rows and columns.', 'grid=[[4,3,2,-1],[3,2,1,-1],[1,1,-1,-2],[-1,-1,-2,-3]]', '8', 'From the top-right, a negative value means every value below it in that column is also negative.', ['Start at top-right.', 'If the value is negative, add the number of remaining rows and move left.', 'Otherwise move down.', 'Return the count.'], 'O(r+c)', 'O(1)', `int countNegatives(vector<vector<int>>& grid) {
    int r=0,c=static_cast<int>(grid[0].size())-1,ans=0;
    while(r<static_cast<int>(grid.size())&&c>=0){
        if(grid[r][c]<0){ans+=static_cast<int>(grid.size())-r;--c;}else ++r;
    }
    return ans;
}`),
  arrayProblem('find-all-numbers-disappeared-in-an-array', 'Find All Numbers Disappeared in an Array', 'easy', 'Values are in [1,n]. Return all values in that range that do not appear.', '[4,3,2,7,8,2,3,1]', '[5,6]', 'Each value can mark its corresponding index as visited by negating that slot.', ['For each value x, inspect index abs(x)-1.', 'Negate that slot if it is positive.', 'Every positive slot after marking corresponds to a missing value.'], 'O(n)', 'O(1) extra excluding output', `vector<int> findDisappearedNumbers(vector<int>& nums) {
    for(int x:nums){int i=abs(x)-1;if(nums[i]>0)nums[i]=-nums[i];}
    vector<int> out;
    for(int i=0;i<static_cast<int>(nums.size());++i)if(nums[i]>0)out.push_back(i+1);
    return out;
}`),
  arrayProblem('find-all-duplicates-in-an-array', 'Find All Duplicates in an Array', 'medium', 'Values are in [1,n] and each appears once or twice. Return all values that appear twice using constant extra space.', '[4,3,2,7,8,2,3,1]', '[2,3]', 'The sign at index abs(value)-1 records whether a value has already appeared.', ['For each value, compute its mapped index.', 'If the mapped value is already negative, report the current value.', 'Otherwise negate it to mark the first appearance.'], 'O(n)', 'O(1) extra excluding output', `vector<int> findDuplicates(vector<int>& nums) {
    vector<int> out;
    for(int x:nums){int i=abs(x)-1;if(nums[i]<0)out.push_back(abs(x));else nums[i]=-nums[i];}
    return out;
}`),
  arrayProblem('first-missing-positive', 'First Missing Positive', 'hard', 'Return the smallest positive integer absent from an unsorted array in O(n) time and constant extra space.', '[3,4,-1,1]', '2', 'If a value x is in [1,n], its correct position is x-1; place values there until each position is correct.', ['For each index, while its value is in [1,n] and not already at its destination, swap it to index value-1.', 'Scan indexes from left to right.', 'The first index i where nums[i] != i+1 yields answer i+1.', 'If all positions match, return n+1.'], 'O(n) amortized', 'O(1)', `int firstMissingPositive(vector<int>& nums) {
    int n=nums.size();
    for(int i=0;i<n;++i)
        while(nums[i]>=1&&nums[i]<=n&&nums[nums[i]-1]!=nums[i])swap(nums[i],nums[nums[i]-1]);
    for(int i=0;i<n;++i)if(nums[i]!=i+1)return i+1;
    return n+1;
}`),
  arrayProblem('maximum-product-of-three-numbers', 'Maximum Product of Three Numbers', 'easy', 'Return the maximum product obtainable from any three numbers.', '[1,2,3,4]', '24', 'The maximum is either the product of the three largest values or the largest value times the two most negative values.', ['Sort the values.', 'Compare the product of the last three values with the product of the first two and last value.', 'Return the larger product.'], 'O(n log n)', 'O(1) extra', `int maximumProduct(vector<int>& nums) {
    sort(nums.begin(),nums.end()); int n=nums.size();
    return max(nums[n-1]*nums[n-2]*nums[n-3],nums[0]*nums[1]*nums[n-1]);
}`),
  arrayProblem('maximum-product-of-two-elements-in-an-array', 'Maximum Product of Two Elements in an Array', 'easy', 'Return the maximum value of (nums[i]-1)*(nums[j]-1) for distinct indices.', '[3,4,5,2]', '12', 'Both factors increase with their chosen values, so the two largest array values give the maximum.', ['Track the largest and second-largest values in one pass.', 'Return (largest-1)*(secondLargest-1).'], 'O(n)', 'O(1)', `int maxProduct(vector<int>& nums) {
    int first=0,second=0;
    for(int x:nums){if(x>=first){second=first;first=x;}else if(x>second)second=x;}
    return (first-1)*(second-1);
}`),
  arrayProblem('boats-to-save-people', 'Boats to Save People', 'medium', 'Each boat carries at most two people and has a weight limit. Find the minimum number of boats.', 'people=[3,2,2,1], limit=3', '3', 'After sorting, pair the lightest person with the heaviest whenever they fit; otherwise the heaviest must travel alone.', ['Sort people by weight.', 'Place left and right at the lightest and heaviest.', 'Count one boat for the heaviest; pair the lightest if their sum fits.', 'Move the pointers inward until no people remain.'], 'O(n log n)', 'O(1) extra', `int numRescueBoats(vector<int>& people, int limit) {
    sort(people.begin(),people.end()); int l=0,r=people.size()-1,boats=0;
    while(l<=r){if(people[l]+people[r]<=limit)++l;--r;++boats;}
    return boats;
}`),
  arrayProblem('removing-minimum-and-maximum-from-array', 'Removing Minimum and Maximum From Array', 'medium', 'Remove both the minimum and maximum array elements using the fewest deletions from either end.', '[2,10,7,5,4,1,8,6]', '5', 'The optimum is one of three plans: remove both from the front, both from the back, or one from each end.', ['Find indexes of the minimum and maximum.', 'Order them as a<=b.', 'Compute min(b+1, n-a, a+1+n-b).', 'Return that minimum number of operations.'], 'O(n)', 'O(1)', `int minimumDeletions(vector<int>& nums) {
    int n=nums.size(),mn=min_element(nums.begin(),nums.end())-nums.begin();
    int mx=max_element(nums.begin(),nums.end())-nums.begin();
    int a=min(mn,mx),b=max(mn,mx);
    return min({b+1,n-a,a+1+n-b});
}`),
  arrayProblem('find-the-duplicate-number', 'Find the Duplicate Number', 'medium', 'An array of n+1 integers contains values in [1,n] and one repeated value. Find the duplicate without modifying the array or using extra space.', '[1,3,4,2,2]', '2', 'Treat each value as a next-pointer index; the duplicate creates a cycle, and Floyd’s algorithm finds its entrance.', ['Use slow=nums[0] and fast=nums[nums[0]] until they meet.', 'Reset one pointer to nums[0].', 'Advance both one step at a time; their next meeting is the duplicate.'], 'O(n)', 'O(1)', `int findDuplicate(vector<int>& nums) {
    int slow=nums[0],fast=nums[0];
    do{slow=nums[slow];fast=nums[nums[fast]];}while(slow!=fast);
    slow=nums[0];
    while(slow!=fast){slow=nums[slow];fast=nums[fast];}
    return slow;
}`),
  arrayProblem('maximum-length-of-subarray-with-positive-product', 'Maximum Length of Subarray With Positive Product', 'medium', 'Return the longest contiguous subarray whose product is positive.', '[1,-2,-3,4]', '4', 'Within a zero-free segment, product is positive exactly when the number of negatives is even.', ['Track the first negative index and the number of negatives since the last zero.', 'At zero, reset the segment state.', 'For even negative count, the whole segment is valid; for odd, best valid range excludes through the first negative from one side.', 'Update the maximum length.'], 'O(n)', 'O(1)', `int getMaxLen(vector<int>& nums) {
    int firstNeg=-1,neg=0,start=0,best=0;
    for(int i=0;i<static_cast<int>(nums.size());++i){
        if(nums[i]==0){start=i+1;firstNeg=-1;neg=0;continue;}
        if(nums[i]<0){if(firstNeg==-1)firstNeg=i;++neg;}
        if(neg%2==0)best=max(best,i-start+1);
        else best=max(best,i-firstNeg);
    }
    return best;
}`),
];

export const arraysSection: DSASection = {
  id: 'arrays',
  slug: 'arrays',
  title: 'Solve Problems on Arrays',
  description: 'Master array manipulation from easy to hard — sliding window, hashing, sorting tricks, matrix problems, and divide-and-conquer counting.',
  icon: '[ ]',
  color: 'from-blue-400 to-blue-600',
  subsections: [
    {
      id: 'array-theory',
      title: 'Theory',
      topics: [
        {
          id: 'arrays-theory',
          slug: 'arrays-theory',
          title: 'Arrays — Theory (Read This First)',
          type: 'lesson',
          difficulty: 'easy',
          introduction: `An array (\`std::vector<int>\` in modern C++) is a block of memory where elements sit **contiguously** (right next to each other) so any element can be reached by index in **O(1)** — the computer computes the exact address as \`base_address + i * element_size\`, no searching needed. Why it exists: it is the most basic building block for organizing a sequence of same-type values, and this O(1) random access is what makes so many array algorithms about being clever with **indices** rather than searching. Real-world usage: every list you scroll through in an app, every row in a spreadsheet, every pixel buffer in an image, every stock-price time series is backed by an array under the hood.`,
          theory: `\`\`\`cpp\nvector<int> arr = {10, 20, 30, 40};\n//                   0    1   2   3   <- indices, 0-based\ncout << arr[2];   // prints 30 instantly — direct address computation, not a search\n\`\`\`\n\n**Prefix Sum — the single most useful array trick.** Precompute a running total so "sum of range [i,j]" becomes an O(1) lookup instead of an O(n) re-scan:\n\`\`\`cpp\nvector<int> prefix(arr.size() + 1, 0);      // prefix[i] = sum of arr[0..i-1]\nfor (int i = 0; i < arr.size(); i++) prefix[i + 1] = prefix[i] + arr[i];\n// sum of arr[i..j] inclusive = prefix[j+1] - prefix[i]\n\`\`\`\nThe \`+1\` offset lets \`prefix[0] = 0\` mean "sum of zero elements," so the formula works even when \`i == 0\` without a special case.\n\n**Kadane's Algorithm — maximum subarray sum.** At each index you only ever have two choices: extend the previous running subarray, or restart fresh here — take whichever gives the bigger sum:\n\`\`\`cpp\nint currentSum = arr[0], maxSum = arr[0];\nfor (int i = 1; i < arr.size(); i++) {\n    currentSum = max(arr[i], currentSum + arr[i]);   // extend or restart\n    maxSum = max(maxSum, currentSum);\n}\n\`\`\`\n\n**Moore's Voting Algorithm — majority element (appears > n/2 times) in O(1) space:**\n\`\`\`cpp\nint candidate = 0, count = 0;\nfor (int num : arr) {\n    if (count == 0) candidate = num;             // no strong candidate — adopt this one\n    count += (num == candidate) ? 1 : -1;\n}\n\`\`\`\nEvery non-majority element that "cancels" the candidate's count uses up one of a strictly-minority group, so the true majority element can never be fully cancelled — it always survives as the final candidate.\n\n**Dutch National Flag (3-pointer partition)** — sort an array of only 0s/1s/2s in one pass using \`low, mid, high\` pointers; after swapping with \`high\` the new \`arr[mid]\` is unexamined so \`mid\` must **not** advance, but after swapping with \`low\` it's already known-good so \`mid\` does advance. See the array problem files for the full template.\n\n**Cyclic Sort** — when values are guaranteed in range \`[1..n]\`, each value has a "correct home" at index \`value - 1\`; repeatedly swapping each element into its home takes O(n) total swaps (every swap places at least one element permanently), useful for "find missing/duplicate number" problems.`,
          codeExamples: [
            { title: 'Simple: range-sum query with prefix sum', language: 'cpp', code: `vector<int> arr = {2, 4, 1, 5, 3};\nvector<int> prefix(arr.size() + 1, 0);\nfor (int i = 0; i < (int)arr.size(); i++) prefix[i + 1] = prefix[i] + arr[i];\n\nint sum_1_to_3 = prefix[4] - prefix[1];   // arr[1]+arr[2]+arr[3] = 4+1+5 = 10`, explanation: 'Build once in O(n), then answer any range-sum query in O(1).' },
            { title: 'Practical: maximum subarray sum (Kadane\'s)', language: 'cpp', code: `int maxSubArray(vector<int>& arr) {\n    int currentSum = arr[0], maxSum = arr[0];\n    for (int i = 1; i < arr.size(); i++) {\n        currentSum = max(arr[i], currentSum + arr[i]);\n        maxSum = max(maxSum, currentSum);\n    }\n    return maxSum;\n}`, explanation: 'One pass, O(1) space — compare to brute-force O(n^2)/O(n^3) checking every subarray.' },
            { title: 'Industry-style: rolling analytics window (e.g. 7-day revenue total)', language: 'cpp', code: `// Prefix sums power dashboards that need many different range totals over the same data\nvector<long long> dailyPrefix(revenue.size() + 1, 0);\nfor (int i = 0; i < (int)revenue.size(); i++) dailyPrefix[i+1] = dailyPrefix[i] + revenue[i];\nlong long weekTotal = dailyPrefix[day + 7] - dailyPrefix[day];   // O(1) per query`, explanation: 'Any analytics dashboard answering many "sum over this date range" queries reuses this exact prefix-sum idea instead of re-summing raw rows each time.' },
          ],
          commonMistakes: [
            'Off-by-one in prefix sum indexing — always sanity check with a tiny 2-element example by hand.',
            'Forgetting Kadane\'s needs the max(arr[i], currentSum + arr[i]) reset logic, not just always adding.',
            'Assuming Moore\'s Voting alone proves a majority exists — if the problem does not guarantee one, a second verification pass over the array is required.',
            'In Dutch Flag partitioning, advancing mid after a swap with high (the new arr[mid] is unexamined and must be rechecked).',
            'Applying cyclic sort when values are not actually guaranteed to be in range [1..n] — it silently produces wrong results otherwise.',
          ],
          revisionNotes: [
            'Prefix sum: O(n) build, O(1) range-sum query.',
            'Kadane\'s: O(n)/O(1) — currentSum = max(arr[i], currentSum + arr[i]).',
            'Moore\'s Voting: O(n)/O(1) — candidate cancels out via count, verify with a second pass if majority isn\'t guaranteed.',
            'Dutch Flag: O(n)/O(1) three-way partition; cyclic sort: O(n)/O(1) for values in [1..n].',
          ],
          interviewQuestions: [
            { question: 'How does prefix sum reduce repeated range-sum queries from O(n) each to O(1) each?', answer: 'By precomputing a running total array once in O(n), any range sum [i,j] can be derived as prefix[j+1] - prefix[i], a single subtraction, instead of re-adding every element in the range each time.', difficulty: 'easy' },
            { question: 'Why does Kadane\'s algorithm work, i.e. why is it safe to "restart" the running sum when it goes negative?', answer: 'If the running sum ending at the previous index is negative, including it in any future subarray can only reduce that subarray\'s total, so the best choice is to discard it and start a fresh subarray at the current element — this greedy local choice is provably optimal because the max subarray ending at index i only depends on the max subarray ending at i-1.', difficulty: 'medium' },
          ],
          keyTakeaways: ['O(1) indexed access is what makes arrays special — most techniques exploit this.', 'Prefix sum, Kadane\'s, Moore\'s Voting, Dutch Flag, and Cyclic Sort are the five array tricks that show up repeatedly across problems.'],
        },
      ],
    },
    {
      id: 'easy-array-problems',
      title: 'Easy Array Problems',
      topics: [
        {
          id: 'remove-duplicates-sorted',
          slug: 'remove-duplicates-sorted',
          title: 'Remove Duplicates from Sorted Array',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Two Pointers',
          conceptsRequired: ['arrays', 'two pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/',
          approaches: [
            {
              name: 'Two-Pointer In-Place',
              intuition: 'Use a slow pointer i that marks the boundary of the unique section. The fast pointer j scans ahead. Whenever j finds a new value, copy it to ++i.',
              steps: [
                'If array is empty, return 0.',
                'Set i = 0 (points to last written unique element).',
                'Loop j from 1 to n-1.',
                '  If arr[j] != arr[i]: increment i, set arr[i] = arr[j].',
                'Return i + 1.',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `int removeDuplicates(vector<int>& nums) {
    if (nums.empty()) return 0;
    int i = 0;
    for (int j = 1; j < nums.size(); j++)
        if (nums[j] != nums[i]) nums[++i] = nums[j];
    return i + 1;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// The function modifies the array IN-PLACE and returns the new length
// "In-place" means: no extra array, we reuse the same memory
int removeDuplicates(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {1, 1, 2, 2, 3};
    int k1 = removeDuplicates(test1);
    cout << k1 << endl;  // Expected: 3 (unique: 1, 2, 3)

    vector<int> test2 = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};
    int k2 = removeDuplicates(test2);
    cout << k2 << endl;  // Expected: 5 (unique: 0, 1, 2, 3, 4)

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

int removeDuplicates(vector<int>& nums) {

    // Edge case: empty array has 0 unique elements
    if (nums.empty()) return 0;

    // i = "write pointer" — points to the last confirmed unique element
    // Everything at index 0..i is our "unique region"
    int i = 0;

    // j = "read pointer" — scans forward looking for new unique values
    // Start at 1 because nums[0] is always included as the first unique
    for (int j = 1; j < nums.size(); j++) {

        // Is nums[j] different from the last unique element we wrote (nums[i])?
        if (nums[j] != nums[i]) {

            // Found a new unique value!
            // ++i advances i FIRST, then we assign: nums[i] = nums[j]
            // (this is "pre-increment" — different from i++ which would use old i)
            nums[++i] = nums[j];
        }
        // If nums[j] == nums[i]: it's a duplicate, skip it (j advances, i stays)
    }

    // The unique region is indices 0 to i (inclusive)
    // Length = i + 1 (because arrays are 0-indexed)
    return i + 1;
}

int main() {
    vector<int> nums = {1, 1, 2, 2, 3};
    int k = removeDuplicates(nums);
    cout << k << endl;  // 3

    // First k elements of nums are now {1, 2, 3, ...}
    for (int i = 0; i < k; i++) cout << nums[i] << " ";
    cout << endl;  // 1 2 3

    return 0;
}`,
              expectedOutput: `3
5`,
            },
          ],
          hints: [
            'Because the array is sorted, duplicates are always adjacent.',
            'Use two pointers: slow for the write position, fast for reading.',
            'You modify the array in-place; the return value is the new length.',
          ],
          solution: `int removeDuplicates(vector<int>& nums) {
    if (nums.empty()) return 0;
    int i = 0;
    for (int j = 1; j < (int)nums.size(); j++)
        if (nums[j] != nums[i]) nums[++i] = nums[j];
    return i + 1;
}`,
        },
        {
          id: 'find-missing-number',
          slug: 'find-missing-number',
          title: 'Find Missing Number in 1..N',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Math / XOR',
          conceptsRequired: ['arrays', 'math', 'XOR'],
          leetcodeUrl: 'https://leetcode.com/problems/missing-number/',
          approaches: [
            {
              name: 'Summation Formula',
              intuition: 'Sum of 1..N is N*(N+1)/2. Subtract the actual array sum to get the missing number.',
              steps: [
                'Compute expected = n*(n+1)/2.',
                'Compute actual = sum of all array elements.',
                'Return expected - actual.',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `int missingNumber(vector<int>& nums) {
    int n = nums.size();
    int expected = n * (n + 1) / 2;
    int actual = 0;
    for (int x : nums) actual += x;
    return expected - actual;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// Array has n-1 elements from range [0..n], find the missing one
// n * (n+1) / 2 = sum of 0+1+2+...+n (Gauss formula)
int missingNumber(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {3, 0, 1};
    cout << missingNumber(test1) << endl;  // Expected: 2

    vector<int> test2 = {0, 1};
    cout << missingNumber(test2) << endl;  // Expected: 2

    vector<int> test3 = {9,6,4,2,3,5,7,0,1};
    cout << missingNumber(test3) << endl;  // Expected: 8

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

int missingNumber(vector<int>& nums) {

    // nums.size() returns how many elements are in the array
    // If the array has n-1 elements from range [0..n], n = nums.size()
    int n = nums.size();

    // Gauss formula: sum of 0+1+2+...+n = n*(n+1)/2
    // This is the sum if NO element was missing
    int expected = n * (n + 1) / 2;

    // Calculate the actual sum of what we have
    int actual = 0;
    for (int x : nums) actual += x;  // add each element to running total

    // The difference = the missing number
    // If expected = 15 and actual = 12, then 3 is missing
    return expected - actual;
}

int main() {
    vector<int> nums = {3, 0, 1};
    cout << missingNumber(nums) << endl;  // 2

    return 0;
}`,
              expectedOutput: `2
2
8`,
            },
            {
              name: 'XOR Trick',
              intuition: 'XOR all indices 0..N with all array values. Each number that appears in both cancels out, leaving the missing number.',
              steps: [
                'xorAll = 0.',
                'For i from 0 to n: xorAll ^= i.',
                'For each x in nums: xorAll ^= x.',
                'Return xorAll.',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `int missingNumber(vector<int>& nums) {
    int xorAll = 0, n = nums.size();
    for (int i = 0; i <= n; i++) xorAll ^= i;
    for (int x : nums) xorAll ^= x;
    return xorAll;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// XOR trick: x ^ x = 0, x ^ 0 = x
// XOR all numbers 0..n with all array elements
// Pairs cancel out, leaving the missing number
int missingNumber(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {3, 0, 1};
    cout << missingNumber(test1) << endl;  // Expected: 2

    vector<int> test2 = {9,6,4,2,3,5,7,0,1};
    cout << missingNumber(test2) << endl;  // Expected: 8

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

int missingNumber(vector<int>& nums) {

    // xorAll will accumulate XOR of everything
    int xorAll = 0;
    int n = nums.size();

    // XOR properties you must know:
    //   a ^ a = 0   (any number XOR itself = 0)
    //   a ^ 0 = a   (any number XOR 0 = itself)
    //   XOR is commutative and associative (order doesn't matter)

    // Step 1: XOR all numbers from 0 to n (the "complete" set)
    // i <= n because the missing number could be n itself
    for (int i = 0; i <= n; i++) {
        xorAll ^= i;  // ^= means XOR and assign (xorAll = xorAll ^ i)
    }

    // Step 2: XOR with all numbers we actually have
    // Each number present in nums appears once in step 1 and once here
    // They cancel: 3^3=0, 0^0=0, 1^1=0
    // Only the missing number (appears only in step 1) survives
    for (int x : nums) {
        xorAll ^= x;
    }

    // xorAll now holds only the missing number
    return xorAll;
}`,
              expectedOutput: `2
8`,
            },
          ],
          hints: [
            'The expected sum of 1..N is N*(N+1)/2; subtract the actual sum.',
            'Alternatively, XOR all values from 0 to N with all array elements.',
            'The summation approach can overflow for large N; use long long or prefer XOR.',
          ],
          solution: `int missingNumber(vector<int>& nums) {
    int n = nums.size(), xorAll = 0;
    for (int i = 0; i <= n; i++) xorAll ^= i;
    for (int x : nums) xorAll ^= x;
    return xorAll;
}`,
        },
        {
          id: 'single-number',
          slug: 'single-number',
          title: 'Single Number (XOR)',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Bit Manipulation / XOR',
          conceptsRequired: ['arrays', 'XOR'],
          leetcodeUrl: 'https://leetcode.com/problems/single-number/',
          approaches: [
            {
              name: 'XOR All Elements',
              intuition: 'XOR is self-inverse: a^a = 0 and a^0 = a. XORing all elements cancels every duplicated number, leaving only the unique one.',
              steps: [
                'Initialize result = 0.',
                'For each x in nums: result ^= x.',
                'Return result.',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `int singleNumber(vector<int>& nums) {
    int res = 0;
    for (int x : nums) res ^= x;
    return res;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// ^ is the XOR (exclusive OR) operator
// Key property: a ^ a = 0, a ^ 0 = a
// So duplicates cancel each other, leaving only the unique element
int singleNumber(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {2, 2, 1};
    cout << singleNumber(test1) << endl;  // Expected: 1

    vector<int> test2 = {4, 1, 2, 1, 2};
    cout << singleNumber(test2) << endl;  // Expected: 4

    vector<int> test3 = {1};
    cout << singleNumber(test3) << endl;  // Expected: 1

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

int singleNumber(vector<int>& nums) {

    // res accumulates the XOR of all elements
    // Start with 0 because: res ^ nums[0] = nums[0] (XOR with 0 gives itself)
    int res = 0;

    for (int x : nums) {
        // ^ is XOR: "exclusive or"
        // For bits: 0^0=0, 1^1=0, 0^1=1, 1^0=1
        // So: same numbers XOR to 0, different XOR to non-zero
        //
        // Example with {4, 1, 2, 1, 2}:
        // res = 0 ^ 4 = 4
        // res = 4 ^ 1 = 5
        // res = 5 ^ 2 = 7
        // res = 7 ^ 1 = 6   (1 appeared again, cancels with earlier 1: 4^5=1, 1^1=0, so effectively)
        // res = 6 ^ 2 = 4   (2 appeared again, cancels with earlier 2)
        // Final: 4 — the unique element!
        res ^= x;  // res = res XOR x
    }

    return res;  // only the non-paired element remains
}

int main() {
    vector<int> test1 = {2, 2, 1};
    cout << singleNumber(test1) << endl;  // 1

    vector<int> test2 = {4, 1, 2, 1, 2};
    cout << singleNumber(test2) << endl;  // 4

    return 0;
}`,
              expectedOutput: `1
4
1`,
            },
          ],
          hints: [
            'XOR of a number with itself is 0; XOR with 0 is the number itself.',
            'Order does not matter in XOR — pairs always cancel.',
            'This runs in O(N) time and O(1) space, which is optimal.',
          ],
          solution: `int singleNumber(vector<int>& nums) {
    int res = 0;
    for (int x : nums) res ^= x;
    return res;
}`,
        },
        ...basicArrayChecklistProblems,
        ...advancedArrayChecklistProblems.filter((topic) => topic.difficulty === 'easy'),
        {
          id: 'move-zeros-end',
          slug: 'move-zeros-end',
          title: 'Move Zeroes',
          type: 'problem',
          difficulty: 'easy',
          problemStatement: 'Move every zero in the array to the end while preserving the relative order of nonzero elements, in place.',
          examples: [{ input: '[0,1,0,3,12]', output: '[1,3,12,0,0]' }],
          pattern: 'Two Pointers',
          conceptsRequired: ['arrays', 'two pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/move-zeroes/',
          approaches: [
            {
              name: 'Two-Pointer Swap',
              intuition: 'Maintain a pointer j that tracks the next position to place a non-zero element. Swap arr[i] and arr[j] whenever arr[i] is non-zero.',
              steps: [
                'Initialize j = 0.',
                'Loop i from 0 to n-1.',
                '  If arr[i] != 0: swap(arr[i], arr[j]); j++.',
                'All zeros are naturally pushed to the end.',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `void moveZeroes(vector<int>& nums) {
    int j = 0;
    for (int i = 0; i < nums.size(); i++)
        if (nums[i] != 0) swap(nums[i], nums[j++]);
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// swap(a, b) swaps values of a and b — built-in C++ function
// Goal: move all zeros to end while keeping non-zero order intact
void moveZeroes(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {0, 1, 0, 3, 12};
    moveZeroes(test1);
    for (int x : test1) cout << x << " ";
    cout << endl;  // Expected: 1 3 12 0 0

    vector<int> test2 = {0, 0, 1};
    moveZeroes(test2);
    for (int x : test2) cout << x << " ";
    cout << endl;  // Expected: 1 0 0

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

void moveZeroes(vector<int>& nums) {

    // j = "write position" — where the next non-zero element should go
    // Think of j as the boundary: everything before j is non-zero
    int j = 0;

    // i scans every element from left to right
    for (int i = 0; i < nums.size(); i++) {

        if (nums[i] != 0) {
            // Found a non-zero element!
            // swap(nums[i], nums[j]) exchanges the values at positions i and j
            // This moves the non-zero to position j, and any zero at j goes to i
            // j++ increments j AFTER the swap (post-increment)
            swap(nums[i], nums[j++]);
        }
        // If nums[i] == 0: skip it, j doesn't move, i moves forward
    }

    // After the loop: all non-zeros are packed at the front (indices 0..j-1)
    // All zeros are at the back (indices j..n-1)
}

int main() {
    vector<int> nums = {0, 1, 0, 3, 12};
    moveZeroes(nums);
    for (int x : nums) cout << x << " ";  // 1 3 12 0 0
    cout << endl;

    return 0;
}`,
              expectedOutput: `1 3 12 0 0
1 0 0 `,
            },
          ],
          hints: [
            'Think of keeping a write pointer that only advances on non-zero elements.',
            'Swapping preserves relative order of non-zero elements.',
            'This runs in O(N) with O(1) space — no extra array needed.',
          ],
          solution: `void moveZeroes(vector<int>& nums) {
    int j = 0;
    for (int i = 0; i < (int)nums.size(); i++)
        if (nums[i]) swap(nums[i], nums[j++]);
}`,
        },
      ],
    },
    {
      id: 'medium-array-problems',
      title: 'Medium Array Problems',
      topics: [
        {
          id: 'two-sum',
          slug: 'two-sum',
          title: 'Two Sum',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Hashing',
          conceptsRequired: ['arrays', 'hash map'],
          leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
          approaches: [
            {
              name: 'Hash Map (One Pass)',
              intuition: 'For each element x, check if target - x is already in the hash map. If yes, we found the pair. Otherwise, store x with its index.',
              steps: [
                'Create an empty map: value → index.',
                'For each index i and value nums[i]:',
                '  complement = target - nums[i].',
                '  If complement is in map: return {map[complement], i}.',
                '  Else: map[nums[i]] = i.',
              ],
              complexity: { time: 'O(N)', space: 'O(N)' },
              code: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int,int> mp;
    for (int i = 0; i < nums.size(); i++) {
        int comp = target - nums[i];
        if (mp.count(comp)) return {mp[comp], i};
        mp[nums[i]] = i;
    }
    return {};
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// Returns a vector of TWO indices {i, j} such that nums[i] + nums[j] == target
// vector<int> as return type = we're returning a list of integers
vector<int> twoSum(vector<int>& nums, int target) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {2, 7, 11, 15};
    vector<int> r1 = twoSum(test1, 9);
    cout << r1[0] << " " << r1[1] << endl;  // Expected: 0 1

    vector<int> test2 = {3, 2, 4};
    vector<int> r2 = twoSum(test2, 6);
    cout << r2[0] << " " << r2[1] << endl;  // Expected: 1 2

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

// Returns pair of indices as a vector {i, j}
vector<int> twoSum(vector<int>& nums, int target) {

    // unordered_map<int, int> maps each VALUE to its INDEX
    // e.g., if nums[3] = 7, store mp[7] = 3
    unordered_map<int, int> mp;  // value → index

    for (int i = 0; i < nums.size(); i++) {

        // We need: nums[i] + nums[j] = target
        // So: nums[j] = target - nums[i]  ← this is the "complement"
        int comp = target - nums[i];

        // mp.count(comp) = 1 if comp exists in map, 0 if not
        // If complement already in map → we found the pair!
        if (mp.count(comp)) {
            // Return indices as a vector literal {mp[comp], i}
            // mp[comp] = index of the complement, i = current index
            return {mp[comp], i};
        }

        // Complement not found yet — store current element for future lookups
        mp[nums[i]] = i;  // remember: value nums[i] is at index i
    }

    return {};  // empty vector = no solution (problem guarantees one exists)
}

int main() {
    vector<int> nums = {2, 7, 11, 15};
    vector<int> res = twoSum(nums, 9);
    cout << res[0] << " " << res[1] << endl;  // 0 1

    return 0;
}`,
              expectedOutput: `0 1
1 2`,
            },
          ],
          hints: [
            'For each element, you need to find its complement (target - element) in the array.',
            'A hash map lets you look up the complement in O(1).',
            'Store index as the value in the map so you can return the pair of indices.',
          ],
          solution: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int,int> mp;
    for (int i = 0; i < (int)nums.size(); i++) {
        int c = target - nums[i];
        if (mp.count(c)) return {mp[c], i};
        mp[nums[i]] = i;
    }
    return {};
}`,
        },
        {
          id: 'sort-012',
          slug: 'sort-012',
          title: 'Sort Array of 0s, 1s, and 2s',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Dutch National Flag',
          conceptsRequired: ['arrays', 'three pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/sort-colors/',
          approaches: [
            {
              name: 'Dutch National Flag Algorithm',
              intuition: 'Maintain three regions: [0..low-1] = 0s, [low..mid-1] = 1s, [high+1..n-1] = 2s, [mid..high] = unsorted. Process the unsorted region with pointer mid.',
              steps: [
                'low = 0, mid = 0, high = n-1.',
                'While mid <= high:',
                '  If arr[mid] == 0: swap(arr[low], arr[mid]); low++; mid++.',
                '  If arr[mid] == 1: mid++.',
                '  If arr[mid] == 2: swap(arr[mid], arr[high]); high--. (do NOT increment mid)',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `void sortColors(vector<int>& nums) {
    int low = 0, mid = 0, high = nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) swap(nums[low++], nums[mid++]);
        else if (nums[mid] == 1) mid++;
        else swap(nums[mid], nums[high--]);
    }
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// Three pointer approach:
// low  = boundary of 0-region (everything before low is 0)
// mid  = current element being processed
// high = boundary of 2-region (everything after high is 2)
void sortColors(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {2, 0, 2, 1, 1, 0};
    sortColors(test1);
    for (int x : test1) cout << x << " ";
    cout << endl;  // Expected: 0 0 1 1 2 2

    vector<int> test2 = {2, 0, 1};
    sortColors(test2);
    for (int x : test2) cout << x << " ";
    cout << endl;  // Expected: 0 1 2

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

void sortColors(vector<int>& nums) {

    // Three pointers divide the array into regions:
    // [0 .. low-1]  → all 0s (confirmed)
    // [low .. mid-1] → all 1s (confirmed)
    // [mid .. high]  → unknown (to be processed)
    // [high+1 .. n-1] → all 2s (confirmed)
    int low = 0;
    int mid = 0;
    int high = nums.size() - 1;

    // Process until mid crosses high (unknown region is empty)
    while (mid <= high) {

        if (nums[mid] == 0) {
            // Current element is 0 → belongs in 0-region
            // Swap with low boundary, then advance BOTH low and mid
            // (we know nums[low] was a 1 because it was in the 1-region,
            //  so after swap, nums[mid] = 1, which is already processed)
            swap(nums[low++], nums[mid++]);
        }
        else if (nums[mid] == 1) {
            // Current element is 1 → already in the right region
            // Just advance mid
            mid++;
        }
        else {
            // nums[mid] == 2 → belongs in 2-region
            // Swap with high boundary, then shrink high
            // IMPORTANT: do NOT advance mid here!
            // The element swapped from high is UNKNOWN (could be 0, 1, or 2)
            // mid needs to re-examine it in the next iteration
            swap(nums[mid], nums[high--]);
        }
    }
}

int main() {
    vector<int> nums = {2, 0, 2, 1, 1, 0};
    sortColors(nums);
    for (int x : nums) cout << x << " ";  // 0 0 1 1 2 2
    cout << endl;

    return 0;
}`,
              expectedOutput: `0 0 1 1 2 2
0 1 2 `,
            },
          ],
          hints: [
            'Dutch National Flag: maintain three pointers for three regions.',
            'When swapping with high, do not advance mid — the swapped element is unknown.',
            'When swapping with low, advance both low and mid since we know low is now a 0.',
          ],
          solution: `void sortColors(vector<int>& nums) {
    int lo = 0, mid = 0, hi = (int)nums.size() - 1;
    while (mid <= hi) {
        if (nums[mid] == 0) swap(nums[lo++], nums[mid++]);
        else if (nums[mid] == 1) mid++;
        else swap(nums[mid], nums[hi--]);
    }
}`,
        },
        {
          id: 'majority-element-1',
          slug: 'majority-element-1',
          title: 'Majority Element (> N/2 times)',
          type: 'problem',
          difficulty: 'easy',
          pattern: "Boyer-Moore Voting",
          conceptsRequired: ['arrays', 'voting algorithm'],
          leetcodeUrl: 'https://leetcode.com/problems/majority-element/',
          approaches: [
            {
              name: "Boyer-Moore Voting Algorithm",
              intuition: 'Pair up different elements and cancel them. The element that survives is the majority candidate. Since the majority element appears > N/2 times it can never be completely cancelled.',
              steps: [
                'candidate = nums[0], count = 1.',
                'For i from 1 to n-1:',
                '  If count == 0: candidate = nums[i], count = 1.',
                '  Else if nums[i] == candidate: count++.',
                '  Else: count--.',
                'Return candidate (guaranteed to be the majority).',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `int majorityElement(vector<int>& nums) {
    int candidate = nums[0], count = 1;
    for (int i = 1; i < nums.size(); i++) {
        if (count == 0) { candidate = nums[i]; count = 1; }
        else if (nums[i] == candidate) count++;
        else count--;
    }
    return candidate;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// Boyer-Moore Voting: think of it as voting
// Candidate gains a vote when it's seen, loses a vote when something else is seen
// Majority element always survives because it has more votes than everything else combined
int majorityElement(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {3, 2, 3};
    cout << majorityElement(test1) << endl;  // Expected: 3

    vector<int> test2 = {2, 2, 1, 1, 1, 2, 2};
    cout << majorityElement(test2) << endl;  // Expected: 2

    vector<int> test3 = {1};
    cout << majorityElement(test3) << endl;  // Expected: 1

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

int majorityElement(vector<int>& nums) {

    // Start with first element as our initial candidate
    int candidate = nums[0];
    int count = 1;  // how many net "votes" our candidate has

    // Start from index 1 (we already used nums[0] as initial candidate)
    for (int i = 1; i < nums.size(); i++) {

        if (count == 0) {
            // Our candidate was completely cancelled out
            // Start fresh with the current element as the new candidate
            candidate = nums[i];
            count = 1;
        }
        else if (nums[i] == candidate) {
            // Same as current candidate → it gains a vote
            count++;
        }
        else {
            // Different from candidate → they cancel each other (both lose 1 vote)
            count--;
        }
    }

    // The surviving candidate is the majority element
    // WHY? Majority appears > n/2 times, so it can never be fully cancelled
    // Even if every other element votes against it, majority still wins
    return candidate;
}

int main() {
    vector<int> nums = {3, 2, 3};
    cout << majorityElement(nums) << endl;  // 3

    vector<int> nums2 = {2, 2, 1, 1, 1, 2, 2};
    cout << majorityElement(nums2) << endl;  // 2

    return 0;
}`,
              expectedOutput: `3
2
1`,
            },
          ],
          hints: [
            'The majority element appears more than N/2 times, so it cannot be eliminated.',
            "Boyer-Moore voting: cancel one occurrence of a different element with one occurrence of the candidate.",
            'The final candidate is always the majority element when a majority is guaranteed to exist.',
          ],
          solution: `int majorityElement(vector<int>& nums) {
    int cand = nums[0], cnt = 1;
    for (int i = 1; i < (int)nums.size(); i++) {
        if (!cnt) { cand = nums[i]; cnt = 1; }
        else cnt += (nums[i] == cand) ? 1 : -1;
    }
    return cand;
}`,
        },
        {
          id: 'kadanes-algorithm',
          slug: 'kadanes-algorithm',
          title: 'Maximum Subarray',
          type: 'problem',
          difficulty: 'medium',
          pattern: "Kadane's / DP",
          conceptsRequired: ['arrays', 'dynamic programming'],
          leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/',
          approaches: [
            {
              name: "Kadane's Algorithm",
              intuition: 'Maintain a running sum. If the running sum becomes negative, it is always better to start fresh from the next element. Track the maximum seen so far.',
              steps: [
                'currentSum = nums[0], maxSum = nums[0].',
                'For i from 1 to n-1:',
                '  currentSum = max(nums[i], currentSum + nums[i]).',
                '  maxSum = max(maxSum, currentSum).',
                'Return maxSum.',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `int maxSubArray(vector<int>& nums) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < nums.size(); i++) {
        cur = max(nums[i], cur + nums[i]);
        best = max(best, cur);
    }
    return best;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// Kadane's: at each position, decide — extend current subarray or start fresh?
// If cur + nums[i] < nums[i], current subarray is a burden → start fresh
int maxSubArray(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << maxSubArray(test1) << endl;  // Expected: 6 ([4,-1,2,1])

    vector<int> test2 = {1};
    cout << maxSubArray(test2) << endl;  // Expected: 1

    vector<int> test3 = {-3, -2, -1};
    cout << maxSubArray(test3) << endl;  // Expected: -1

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

int maxSubArray(vector<int>& nums) {

    // cur = max subarray sum ENDING at the current position
    // best = global maximum subarray sum seen so far
    // Both start at nums[0] to handle all-negative arrays correctly
    int cur = nums[0];
    int best = nums[0];

    // Start from index 1 (nums[0] is already our initial subarray)
    for (int i = 1; i < nums.size(); i++) {

        // KEY DECISION: should we extend the existing subarray or start fresh?
        // Option A: extend → cur + nums[i]
        // Option B: start fresh → nums[i]  (abandon the previous subarray)
        //
        // If cur is negative, adding it to nums[i] makes things worse
        // So when cur < 0, starting fresh (just nums[i]) is always better
        // max() automatically makes this choice
        cur = max(nums[i], cur + nums[i]);

        // Update global best
        best = max(best, cur);
    }

    return best;
}

int main() {
    vector<int> nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << maxSubArray(nums) << endl;  // 6

    return 0;
}`,
              expectedOutput: `6
1
-1`,
            },
          ],
          hints: [
            'A negative prefix sum only hurts any subarray starting after it — reset to 0 when current sum goes negative.',
            'Initialize with nums[0], not 0, to handle all-negative arrays.',
            "This is essentially the DP recurrence: dp[i] = max(nums[i], dp[i-1] + nums[i]).",
          ],
          solution: `int maxSubArray(vector<int>& nums) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        cur = max(nums[i], cur + nums[i]);
        best = max(best, cur);
    }
    return best;
}`,
        },
        {
          id: 'stock-buy-sell',
          slug: 'stock-buy-sell',
          title: 'Best Time to Buy and Sell Stock (1 Transaction)',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Greedy / Linear Scan',
          conceptsRequired: ['arrays', 'greedy'],
          leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
          approaches: [
            {
              name: 'Track Minimum and Max Profit',
              intuition: 'For each day, the best profit selling on that day is prices[i] - minSoFar. Update minSoFar as we go.',
              steps: [
                'minPrice = INT_MAX, maxProfit = 0.',
                'For each price p:',
                '  minPrice = min(minPrice, p).',
                '  maxProfit = max(maxProfit, p - minPrice).',
                'Return maxProfit.',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX, maxProfit = 0;
    for (int p : prices) {
        minPrice = min(minPrice, p);
        maxProfit = max(maxProfit, p - minPrice);
    }
    return maxProfit;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// INT_MAX = largest possible int = 2,147,483,647
// We use it so that the first price always becomes minPrice
int maxProfit(vector<int>& prices) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {7, 1, 5, 3, 6, 4};
    cout << maxProfit(test1) << endl;  // Expected: 5 (buy at 1, sell at 6)

    vector<int> test2 = {7, 6, 4, 3, 1};
    cout << maxProfit(test2) << endl;  // Expected: 0 (prices only fall, no profit)

    vector<int> test3 = {2, 4, 1};
    cout << maxProfit(test3) << endl;  // Expected: 2 (buy at 2, sell at 4)

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

int maxProfit(vector<int>& prices) {

    // Track the minimum price seen so far (the cheapest "buy" opportunity)
    // INT_MAX = 2,147,483,647: ensures the very first price becomes minPrice
    int minPrice = INT_MAX;

    // Track the best profit we could have made
    // 0 means "don't trade at all" — we can always choose not to buy
    int maxProfit = 0;

    // Scan prices left to right (day by day)
    for (int p : prices) {

        // Update minimum price seen so far
        // min(a, b) returns the smaller of a and b
        minPrice = min(minPrice, p);

        // What profit could we make selling TODAY?
        // p - minPrice = today's price minus cheapest buy price (before today)
        // This is always valid because minPrice was recorded BEFORE current day
        maxProfit = max(maxProfit, p - minPrice);
    }

    // maxProfit is 0 if prices only decreased (no profitable trade exists)
    return maxProfit;
}

int main() {
    vector<int> prices = {7, 1, 5, 3, 6, 4};
    cout << maxProfit(prices) << endl;  // 5

    return 0;
}`,
              expectedOutput: `5
0
2`,
            },
          ],
          hints: [
            'Buy at the cheapest price seen so far.',
            'On each day, compute the profit if you sold today.',
            'You must buy before you sell — tracking minimum from the left handles this.',
          ],
          solution: `int maxProfit(vector<int>& prices) {
    int lo = INT_MAX, best = 0;
    for (int p : prices) { lo = min(lo, p); best = max(best, p - lo); }
    return best;
}`,
        },
        {
          id: 'longest-consecutive-sequence',
          slug: 'longest-consecutive-sequence',
          title: 'Longest Consecutive Sequence',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Hashing',
          conceptsRequired: ['arrays', 'hash set'],
          leetcodeUrl: 'https://leetcode.com/problems/longest-consecutive-sequence/',
          approaches: [
            {
              name: 'Hash Set with Sequence Start Detection',
              intuition: 'Insert all numbers into a set. For each number that has no left neighbor (x-1 not in set), try to extend the sequence rightward. This ensures each sequence is counted exactly once.',
              steps: [
                'Insert all elements into an unordered_set.',
                'For each x in the set, if x-1 is NOT in set (x is a sequence start):',
                '  Count consecutive: while x++ is in set, increment length.',
                '  Update maxLen.',
                'Return maxLen.',
              ],
              complexity: { time: 'O(N)', space: 'O(N)' },
              code: `int longestConsecutive(vector<int>& nums) {
    unordered_set<int> st(nums.begin(), nums.end());
    int maxLen = 0;
    for (int x : st) {
        if (!st.count(x - 1)) {
            int cur = x, len = 1;
            while (st.count(cur + 1)) { cur++; len++; }
            maxLen = max(maxLen, len);
        }
    }
    return maxLen;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// unordered_set<int> = hash set (O(1) lookup, no duplicates, no order)
// st.count(x) returns 1 if x is in set, 0 if not
int longestConsecutive(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {100, 4, 200, 1, 3, 2};
    cout << longestConsecutive(test1) << endl;  // Expected: 4 (1,2,3,4)

    vector<int> test2 = {0, 3, 7, 2, 5, 8, 4, 6, 0, 1};
    cout << longestConsecutive(test2) << endl;  // Expected: 9 (0..8)

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

int longestConsecutive(vector<int>& nums) {

    // Insert ALL elements into a hash set for O(1) lookup
    // unordered_set automatically removes duplicates
    // Initializer: st(nums.begin(), nums.end()) copies the entire vector into the set
    unordered_set<int> st(nums.begin(), nums.end());

    int maxLen = 0;

    // For each number in the set, check if it could be the START of a sequence
    for (int x : st) {

        // A number x is a sequence start ONLY if (x-1) is NOT in the set
        // If x-1 exists, then x is in the MIDDLE of a sequence, not the start
        // We skip it to avoid redundant counting
        // !st.count(x-1) = "x-1 is NOT in the set"
        if (!st.count(x - 1)) {

            // x is a sequence start! Now extend rightward as far as possible
            int cur = x;   // current number in sequence
            int len = 1;   // length of current sequence (starting with x itself)

            // Keep extending: check if cur+1 exists in set
            while (st.count(cur + 1)) {
                cur++;   // move to next number
                len++;   // sequence gets longer
            }

            // Update maximum length
            maxLen = max(maxLen, len);
        }
    }

    return maxLen;
}

int main() {
    vector<int> nums = {100, 4, 200, 1, 3, 2};
    cout << longestConsecutive(nums) << endl;  // 4

    return 0;
}`,
              expectedOutput: `4
9`,
            },
          ],
          hints: [
            'Put all numbers in a hash set for O(1) lookup.',
            'Only start counting from a number that has no predecessor (x-1 not in set).',
            'This prevents re-counting from the middle of sequences, keeping the total work O(N).',
          ],
          solution: `int longestConsecutive(vector<int>& nums) {
    unordered_set<int> st(nums.begin(), nums.end()); int res = 0;
    for (int x : st) if (!st.count(x-1)) { int c = x, l = 1; while (st.count(++c)) l++; res = max(res, l); }
    return res;
}`,
        },
        {
          id: 'set-matrix-zeroes',
          slug: 'set-matrix-zeroes',
          title: 'Set Matrix Zeroes',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Matrix / In-place Marking',
          conceptsRequired: ['arrays', 'matrix', 'in-place'],
          leetcodeUrl: 'https://leetcode.com/problems/set-matrix-zeroes/',
          approaches: [
            {
              name: 'Use First Row and Column as Markers',
              intuition: 'Use the first row and first column of the matrix itself as markers for which rows/columns should be zeroed, avoiding extra space.',
              steps: [
                'Check if row 0 or col 0 originally contains a zero (store flags).',
                'For each (i,j) with i>0 and j>0: if matrix[i][j]==0, set matrix[i][0]=0 and matrix[0][j]=0.',
                'For each (i,j) with i>0 and j>0: if matrix[i][0]==0 or matrix[0][j]==0, set matrix[i][j]=0.',
                'Handle row 0 and col 0 separately using the stored flags.',
              ],
              complexity: { time: 'O(M*N)', space: 'O(1)' },
              code: `void setZeroes(vector<vector<int>>& matrix) {
    int m = matrix.size(), n = matrix[0].size();
    bool row0 = false, col0 = false;
    for (int j = 0; j < n; j++) if (matrix[0][j] == 0) row0 = true;
    for (int i = 0; i < m; i++) if (matrix[i][0] == 0) col0 = true;
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            if (matrix[i][j] == 0) { matrix[i][0] = 0; matrix[0][j] = 0; }
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++)
            if (matrix[i][0] == 0 || matrix[0][j] == 0) matrix[i][j] = 0;
    if (row0) for (int j = 0; j < n; j++) matrix[0][j] = 0;
    if (col0) for (int i = 0; i < m; i++) matrix[i][0] = 0;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// vector<vector<int>>& = 2D matrix passed by reference (no copy, any changes affect original)
// Goal: if any cell is 0, set its entire row and column to 0 — in-place, O(1) extra space
void setZeroes(vector<vector<int>>& matrix) {
    // Write your solution here

}

int main() {
    vector<vector<int>> mat = {{1,1,1},{1,0,1},{1,1,1}};
    setZeroes(mat);
    for (auto& row : mat) {
        for (int x : row) cout << x << " ";
        cout << endl;
    }
    // Expected:
    // 1 0 1
    // 0 0 0
    // 1 0 1

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

void setZeroes(vector<vector<int>>& matrix) {

    int m = matrix.size();     // number of rows
    int n = matrix[0].size();  // number of columns

    // Flags to remember whether the FIRST ROW or FIRST COLUMN itself contains a 0
    // We need separate flags because we'll reuse them as markers
    bool row0 = false, col0 = false;

    // Check if first row has any 0
    for (int j = 0; j < n; j++) if (matrix[0][j] == 0) row0 = true;

    // Check if first column has any 0
    for (int i = 0; i < m; i++) if (matrix[i][0] == 0) col0 = true;

    // PASS 1: Use first row and first column as markers
    // For every 0 at (i,j) with i>0,j>0:
    //   mark matrix[i][0] = 0  (this row needs to be zeroed)
    //   mark matrix[0][j] = 0  (this column needs to be zeroed)
    for (int i = 1; i < m; i++) {
        for (int j = 1; j < n; j++) {
            if (matrix[i][j] == 0) {
                matrix[i][0] = 0;  // row marker
                matrix[0][j] = 0;  // col marker
            }
        }
    }

    // PASS 2: Actually zero out cells (excluding first row and col)
    // If row marker is 0 OR col marker is 0 → zero this cell
    for (int i = 1; i < m; i++) {
        for (int j = 1; j < n; j++) {
            if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                matrix[i][j] = 0;
            }
        }
    }

    // Handle first row: if it originally had a 0, zero the entire first row
    if (row0) for (int j = 0; j < n; j++) matrix[0][j] = 0;

    // Handle first col: if it originally had a 0, zero the entire first column
    if (col0) for (int i = 0; i < m; i++) matrix[i][0] = 0;
}

int main() {
    vector<vector<int>> mat = {{1,1,1},{1,0,1},{1,1,1}};
    setZeroes(mat);
    for (auto& row : mat) {
        for (int x : row) cout << x << " ";
        cout << endl;
    }
    return 0;
}`,
              expectedOutput: `1 0 1
0 0 0
1 0 1 `,
            },
          ],
          hints: [
            'Naively scanning and zeroing simultaneously will wrongly zero elements.',
            'Use a two-pass approach: first mark which rows/columns need zeroing, then zero them.',
            'Use the first row and column as O(1) auxiliary space to avoid extra arrays.',
          ],
          solution: `void setZeroes(vector<vector<int>>& m) {
    int R = m.size(), C = m[0].size(); bool r0=false, c0=false;
    for (int j=0;j<C;j++) if(!m[0][j]) r0=true;
    for (int i=0;i<R;i++) if(!m[i][0]) c0=true;
    for (int i=1;i<R;i++) for (int j=1;j<C;j++) if(!m[i][j]){m[i][0]=0;m[0][j]=0;}
    for (int i=1;i<R;i++) for (int j=1;j<C;j++) if(!m[i][0]||!m[0][j]) m[i][j]=0;
    if(r0) for(int j=0;j<C;j++) m[0][j]=0;
    if(c0) for(int i=0;i<R;i++) m[i][0]=0;
}`,
        },
        {
          id: 'spiral-matrix',
          slug: 'spiral-matrix',
          title: 'Spiral Matrix',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Matrix / Simulation',
          conceptsRequired: ['arrays', 'matrix'],
          leetcodeUrl: 'https://leetcode.com/problems/spiral-matrix/',
          approaches: [
            {
              name: 'Layer Boundaries Simulation',
              intuition: 'Maintain four boundaries: top, bottom, left, right. Traverse the outermost layer in spiral order, then shrink the boundaries inward.',
              steps: [
                'Initialize top=0, bottom=m-1, left=0, right=n-1.',
                'While top <= bottom and left <= right:',
                '  Traverse left→right along top row; top++.',
                '  Traverse top→bottom along right col; right--.',
                '  If top <= bottom: traverse right→left along bottom row; bottom--.',
                '  If left <= right: traverse bottom→top along left col; left++.',
              ],
              complexity: { time: 'O(M*N)', space: 'O(1) extra' },
              code: `vector<int> spiralOrder(vector<vector<int>>& matrix) {
    vector<int> res;
    int top = 0, bottom = matrix.size()-1, left = 0, right = matrix[0].size()-1;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) res.push_back(matrix[top][j]); top++;
        for (int i = top; i <= bottom; i++) res.push_back(matrix[i][right]); right--;
        if (top <= bottom) { for (int j = right; j >= left; j--) res.push_back(matrix[bottom][j]); bottom--; }
        if (left <= right) { for (int i = bottom; i >= top; i--) res.push_back(matrix[i][left]); left++; }
    }
    return res;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// Traverse matrix in spiral order: right → down → left → up → repeat
// Use 4 boundary variables: top, bottom, left, right
vector<int> spiralOrder(vector<vector<int>>& matrix) {
    // Write your solution here

}

int main() {
    vector<vector<int>> mat = {{1,2,3},{4,5,6},{7,8,9}};
    vector<int> res = spiralOrder(mat);
    for (int x : res) cout << x << " ";
    cout << endl;  // Expected: 1 2 3 6 9 8 7 4 5

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

vector<int> spiralOrder(vector<vector<int>>& matrix) {

    vector<int> res;

    // 4 boundary pointers that shrink inward after each pass
    int top = 0;
    int bottom = matrix.size() - 1;     // last row index
    int left = 0;
    int right = matrix[0].size() - 1;   // last column index

    while (top <= bottom && left <= right) {

        // Move RIGHT across the top row
        for (int j = left; j <= right; j++) res.push_back(matrix[top][j]);
        top++;  // top row is done, shrink boundary inward

        // Move DOWN along the right column
        for (int i = top; i <= bottom; i++) res.push_back(matrix[i][right]);
        right--;  // right column is done, shrink boundary inward

        // Move LEFT across the bottom row (only if there's still a bottom row)
        if (top <= bottom) {
            for (int j = right; j >= left; j--) res.push_back(matrix[bottom][j]);
            bottom--;  // bottom row is done, shrink boundary inward
        }

        // Move UP along the left column (only if there's still a left column)
        if (left <= right) {
            for (int i = bottom; i >= top; i--) res.push_back(matrix[i][left]);
            left++;  // left column is done, shrink boundary inward
        }
    }

    return res;
}

int main() {
    vector<vector<int>> mat = {{1,2,3},{4,5,6},{7,8,9}};
    vector<int> res = spiralOrder(mat);
    for (int x : res) cout << x << " ";  // 1 2 3 6 9 8 7 4 5
    cout << endl;
    return 0;
}`,
              expectedOutput: `1 2 3 6 9 8 7 4 5 `,
            },
          ],
          hints: [
            'Use four boundary variables: top, bottom, left, right.',
            'After each directional pass, shrink the corresponding boundary.',
            'Always check boundary conditions before traversing bottom and left passes to handle non-square matrices.',
          ],
          solution: `vector<int> spiralOrder(vector<vector<int>>& mat) {
    vector<int> res; int t=0,b=mat.size()-1,l=0,r=mat[0].size()-1;
    while(t<=b&&l<=r){
        for(int j=l;j<=r;j++) res.push_back(mat[t][j]); t++;
        for(int i=t;i<=b;i++) res.push_back(mat[i][r]); r--;
        if(t<=b){for(int j=r;j>=l;j--) res.push_back(mat[b][j]); b--;}
        if(l<=r){for(int i=b;i>=t;i--) res.push_back(mat[i][l]); l++;}
    }
    return res;
}`,
        },
        {
          id: 'count-subarrays-sum',
          slug: 'count-subarrays-sum',
          title: 'Count Subarrays with Given Sum',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Prefix Sum + Hashing',
          conceptsRequired: ['arrays', 'prefix sum', 'hash map'],
          leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
          approaches: [
            {
              name: 'Prefix Sum with Frequency Map',
              intuition: 'If prefixSum[j] - prefixSum[i] = k, then subarray [i+1..j] sums to k. Count how many previous prefix sums equal (currentPrefixSum - k).',
              steps: [
                'Map: prefixCount = {0: 1}.',
                'prefixSum = 0, count = 0.',
                'For each x in nums:',
                '  prefixSum += x.',
                '  count += prefixCount[prefixSum - k].',
                '  prefixCount[prefixSum]++.',
                'Return count.',
              ],
              complexity: { time: 'O(N)', space: 'O(N)' },
              code: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<int,int> mp;
    mp[0] = 1;
    int ps = 0, count = 0;
    for (int x : nums) {
        ps += x;
        count += mp[ps - k];
        mp[ps]++;
    }
    return count;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// mp[prefixSum] = how many times this prefix sum has occurred
// If prefixSum - k was seen before, those previous positions form subarrays with sum k
int subarraySum(vector<int>& nums, int k) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {1, 1, 1};
    cout << subarraySum(test1, 2) << endl;  // Expected: 2 ([1,1] at start, [1,1] at end)

    vector<int> test2 = {1, 2, 3};
    cout << subarraySum(test2, 3) << endl;  // Expected: 2 ([3] and [1,2])

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

int subarraySum(vector<int>& nums, int k) {

    // mp stores: prefix_sum → how many times this prefix sum has appeared
    unordered_map<int, int> mp;

    // Initialize: prefix sum of 0 has appeared 1 time (before the array starts)
    // This handles subarrays starting from index 0
    // e.g., if ps[3] = k, then subarray [0..3] has sum k
    //        ps[3] - k = 0, which appeared 1 time → count += 1 ✓
    mp[0] = 1;

    int ps = 0;      // running prefix sum
    int count = 0;   // number of subarrays with sum exactly k

    for (int x : nums) {

        ps += x;  // extend prefix sum by current element

        // KEY INSIGHT: if (ps - k) was seen before at index j,
        // then subarray (j+1..current) has sum = ps - (ps-k) = k
        // mp[ps - k] = how many such subarrays end here
        // mp[ps - k] returns 0 if key doesn't exist (default for int in map)
        count += mp[ps - k];

        // Record current prefix sum (increment its count)
        // We add AFTER checking to avoid using the current index as both endpoints
        mp[ps]++;
    }

    return count;
}

int main() {
    vector<int> nums = {1, 1, 1};
    cout << subarraySum(nums, 2) << endl;  // 2

    return 0;
}`,
              expectedOutput: `2
2`,
            },
          ],
          hints: [
            'Use prefix sums and a frequency map.',
            'Initialize the map with {0:1} to handle subarrays starting from index 0.',
            'For each new prefix sum, add the frequency of (prefixSum - k) to the answer.',
          ],
          solution: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<int,int> mp; mp[0]=1; int ps=0,cnt=0;
    for (int x:nums){ps+=x;cnt+=mp[ps-k];mp[ps]++;}
    return cnt;
}`,
        },
        ...advancedArrayChecklistProblems.filter((topic) => topic.difficulty === 'medium'),
      ],
    },
    {
      id: 'hard-array-problems',
      title: 'Hard Array Problems',
      topics: [
        {
          id: 'majority-element-2',
          slug: 'majority-element-2',
          title: 'Majority Element II (> N/3 times)',
          type: 'problem',
          difficulty: 'medium',
          pattern: "Boyer-Moore Voting (Extended)",
          conceptsRequired: ['arrays', 'voting algorithm'],
          leetcodeUrl: 'https://leetcode.com/problems/majority-element-ii/',
          approaches: [
            {
              name: "Extended Boyer-Moore Voting",
              intuition: 'There can be at most 2 elements appearing more than N/3 times. Use two candidates with two counters. Run a second verification pass to confirm both candidates.',
              steps: [
                'Maintain candidate1, candidate2, count1=0, count2=0.',
                'For each x: if x==cand1 count1++, else if x==cand2 count2++, else if count1==0 cand1=x,count1=1, else if count2==0 cand2=x,count2=1, else count1--,count2--.',
                'Verification pass: count actual occurrences of cand1 and cand2.',
                'Add to result if count > n/3.',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `vector<int> majorityElement(vector<int>& nums) {
    int c1 = 0, c2 = 0, cand1 = INT_MIN, cand2 = INT_MIN;
    for (int x : nums) {
        if (x == cand1) c1++;
        else if (x == cand2) c2++;
        else if (c1 == 0) { cand1 = x; c1 = 1; }
        else if (c2 == 0) { cand2 = x; c2 = 1; }
        else { c1--; c2--; }
    }
    c1 = c2 = 0;
    for (int x : nums) { if (x == cand1) c1++; else if (x == cand2) c2++; }
    vector<int> res;
    int n = nums.size();
    if (c1 > n/3) res.push_back(cand1);
    if (c2 > n/3) res.push_back(cand2);
    return res;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// Find ALL elements appearing more than n/3 times
// At most 2 such elements can exist (since 3 * (n/3+1) > n)
// INT_MIN = -2147483648 = smallest possible int, used as "no candidate yet"
vector<int> majorityElement(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {3, 2, 3};
    vector<int> r1 = majorityElement(test1);
    for (int x : r1) cout << x << " ";
    cout << endl;  // Expected: 3

    vector<int> test2 = {1, 1, 1, 3, 3, 2, 2, 2};
    vector<int> r2 = majorityElement(test2);
    for (int x : r2) cout << x << " ";
    cout << endl;  // Expected: 1 2 (both appear >2 times in array of size 8)

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

vector<int> majorityElement(vector<int>& nums) {

    // Two candidate tracking — extended Boyer-Moore Voting
    // INT_MIN used as sentinel "no candidate set yet" (smallest int value)
    int c1 = 0, c2 = 0;
    int cand1 = INT_MIN, cand2 = INT_MIN;

    // PASS 1: Find the two potential majority candidates
    for (int x : nums) {
        if (x == cand1)       c1++;          // x matches candidate 1 → boost its count
        else if (x == cand2)  c2++;          // x matches candidate 2 → boost its count
        else if (c1 == 0) { cand1 = x; c1 = 1; }   // slot 1 is empty → assign x
        else if (c2 == 0) { cand2 = x; c2 = 1; }   // slot 2 is empty → assign x
        else { c1--; c2--; }  // x is a different element → cancel one count from each
    }

    // PASS 2: Verify — the first pass only FINDS candidates, not confirms them
    // Re-count how many times each candidate actually appears
    c1 = c2 = 0;
    for (int x : nums) {
        if (x == cand1) c1++;
        else if (x == cand2) c2++;
    }

    vector<int> res;
    int n = nums.size();

    // Only include if count is strictly greater than n/3
    if (c1 > n / 3) res.push_back(cand1);
    if (c2 > n / 3) res.push_back(cand2);

    return res;
}

int main() {
    vector<int> nums = {1, 1, 1, 3, 3, 2, 2, 2};
    auto res = majorityElement(nums);
    for (int x : res) cout << x << " ";  // 1 2
    cout << endl;
    return 0;
}`,
              expectedOutput: `3
1 2 `,
            },
          ],
          hints: [
            'At most 2 elements can appear more than N/3 times.',
            'Use two Boyer-Moore candidates simultaneously.',
            'Always verify candidates in a second pass — the first pass only finds potential candidates.',
          ],
          solution: `vector<int> majorityElement(vector<int>& nums) {
    int c1=0,c2=0,x1=INT_MIN,x2=INT_MIN;
    for(int x:nums){if(x==x1)c1++;else if(x==x2)c2++;else if(!c1){x1=x;c1=1;}else if(!c2){x2=x;c2=1;}else{c1--;c2--;}}
    c1=c2=0; for(int x:nums){if(x==x1)c1++;else if(x==x2)c2++;}
    vector<int> res; int n=nums.size(); if(c1>n/3)res.push_back(x1); if(c2>n/3)res.push_back(x2); return res;
}`,
        },
        {
          id: 'three-sum',
          slug: 'three-sum',
          title: '3Sum — Find All Triplets Summing to Zero',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Sort + Two Pointers',
          conceptsRequired: ['arrays', 'sorting', 'two pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/3sum/',
          approaches: [
            {
              name: 'Sort + Two Pointer',
              intuition: 'Sort the array. Fix one element and use two pointers on the remaining portion to find pairs summing to -nums[i]. Skip duplicates to avoid repeated triplets.',
              steps: [
                'Sort nums.',
                'For i from 0 to n-3 (skip duplicates: if i>0 && nums[i]==nums[i-1] continue):',
                '  lo = i+1, hi = n-1.',
                '  While lo < hi:',
                '    sum = nums[i] + nums[lo] + nums[hi].',
                '    If sum == 0: add triplet, skip duplicates for lo and hi, advance both.',
                '    If sum < 0: lo++. If sum > 0: hi--.',
              ],
              complexity: { time: 'O(N²)', space: 'O(1) extra' },
              code: `vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> res;
    int n = nums.size();
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] == nums[i-1]) continue;
        int lo = i + 1, hi = n - 1;
        while (lo < hi) {
            int s = nums[i] + nums[lo] + nums[hi];
            if (s == 0) {
                res.push_back({nums[i], nums[lo], nums[hi]});
                while (lo < hi && nums[lo] == nums[lo+1]) lo++;
                while (lo < hi && nums[hi] == nums[hi-1]) hi--;
                lo++; hi--;
            } else if (s < 0) lo++;
            else hi--;
        }
    }
    return res;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// Find all unique triplets [a, b, c] where a + b + c = 0
// sort() first, then fix one element and use two pointers for the rest
// vector<vector<int>> = 2D array (list of triplets)
vector<vector<int>> threeSum(vector<int>& nums) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {-1, 0, 1, 2, -1, -4};
    vector<vector<int>> r1 = threeSum(test1);
    for (auto& t : r1) cout << t[0] << " " << t[1] << " " << t[2] << endl;
    // Expected: -1 -1 2 and -1 0 1

    cout << "---" << endl;
    vector<int> test2 = {0, 0, 0};
    vector<vector<int>> r2 = threeSum(test2);
    for (auto& t : r2) cout << t[0] << " " << t[1] << " " << t[2] << endl;
    // Expected: 0 0 0

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> threeSum(vector<int>& nums) {

    // Sort so duplicates are adjacent and two-pointer works correctly
    sort(nums.begin(), nums.end());

    vector<vector<int>> res;  // result: list of triplets
    int n = nums.size();

    // Fix the first element of the triplet
    for (int i = 0; i < n - 2; i++) {

        // Skip duplicate values for i (avoid duplicate triplets)
        // Only skip when i > 0 (first occurrence is always considered)
        if (i > 0 && nums[i] == nums[i - 1]) continue;

        // Two-pointer search for the other two elements
        int lo = i + 1;   // left pointer: just after i
        int hi = n - 1;   // right pointer: end of array

        while (lo < hi) {
            int s = nums[i] + nums[lo] + nums[hi];  // sum of 3 elements

            if (s == 0) {
                // Found a valid triplet — add it to result
                // {a, b, c} creates a vector<int> inline
                res.push_back({nums[i], nums[lo], nums[hi]});

                // Skip duplicates for lo (skip consecutive equal values)
                while (lo < hi && nums[lo] == nums[lo + 1]) lo++;

                // Skip duplicates for hi (skip consecutive equal values)
                while (lo < hi && nums[hi] == nums[hi - 1]) hi--;

                // Move both pointers inward to find next triplet
                lo++;
                hi--;

            } else if (s < 0) {
                lo++;  // sum too small → move left pointer right to increase sum

            } else {
                hi--;  // sum too big → move right pointer left to decrease sum
            }
        }
    }

    return res;
}

int main() {
    vector<int> nums = {-1, 0, 1, 2, -1, -4};
    auto res = threeSum(nums);
    for (auto& t : res) cout << t[0] << " " << t[1] << " " << t[2] << endl;
    return 0;
}`,
              expectedOutput: `-1 -1 2
-1 0 1
---
0 0 0`,
            },
          ],
          hints: [
            'Sort first; it makes duplicate skipping and two-pointer both work.',
            'Fix the first element and apply two-sum with two pointers on the rest.',
            'Skip duplicates at all three levels (i, lo, hi) to avoid repeat triplets.',
          ],
          solution: `vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(),nums.end()); vector<vector<int>> res; int n=nums.size();
    for(int i=0;i<n-2;i++){
        if(i&&nums[i]==nums[i-1])continue;
        int l=i+1,r=n-1;
        while(l<r){int s=nums[i]+nums[l]+nums[r];if(!s){res.push_back({nums[i],nums[l],nums[r]});while(l<r&&nums[l]==nums[l+1])l++;while(l<r&&nums[r]==nums[r-1])r--;l++;r--;}else if(s<0)l++;else r--;}
    }
    return res;
}`,
        },
        {
          id: 'four-sum',
          slug: 'four-sum',
          title: '4Sum — Find All Quadruplets',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Sort + Two Pointers',
          conceptsRequired: ['arrays', 'sorting', 'two pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/4sum/',
          approaches: [
            {
              name: 'Sort + Nested Two Pointers',
              intuition: 'Extend 3Sum. Fix two elements with nested loops (i, j), then apply two-pointer search on the remaining portion. Careful duplicate skipping at all levels.',
              steps: [
                'Sort nums.',
                'For i from 0 to n-3:',
                '  Skip duplicate i. For j from i+1 to n-2:',
                '    Skip duplicate j. lo = j+1, hi = n-1.',
                '    While lo < hi: compute sum. Handle == target (add, skip dups, advance), < target (lo++), > target (hi--).',
              ],
              complexity: { time: 'O(N³)', space: 'O(1) extra' },
              code: `vector<vector<int>> fourSum(vector<int>& nums, int target) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> res; int n = nums.size();
    for (int i = 0; i < n-3; i++) {
        if (i && nums[i] == nums[i-1]) continue;
        for (int j = i+1; j < n-2; j++) {
            if (j > i+1 && nums[j] == nums[j-1]) continue;
            int lo = j+1, hi = n-1;
            while (lo < hi) {
                long long s = (long long)nums[i]+nums[j]+nums[lo]+nums[hi];
                if (s == target) {
                    res.push_back({nums[i],nums[j],nums[lo],nums[hi]});
                    while (lo<hi && nums[lo]==nums[lo+1]) lo++;
                    while (lo<hi && nums[hi]==nums[hi-1]) hi--;
                    lo++; hi--;
                } else if (s < target) lo++;
                else hi--;
            }
        }
    }
    return res;
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// Find all unique quadruplets [a,b,c,d] where a+b+c+d == target
// long long = 64-bit integer (larger range than int, avoids overflow for large values)
vector<vector<int>> fourSum(vector<int>& nums, int target) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {1, 0, -1, 0, -2, 2};
    vector<vector<int>> r1 = fourSum(test1, 0);
    for (auto& q : r1) cout << q[0]<<" "<<q[1]<<" "<<q[2]<<" "<<q[3] << endl;
    // Expected: -2 -1 1 2 and -2 0 0 2 and -1 0 0 1

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> fourSum(vector<int>& nums, int target) {

    // Sort so duplicates are adjacent, enabling skip and two-pointer
    sort(nums.begin(), nums.end());

    vector<vector<int>> res;
    int n = nums.size();

    // Fix first element with outer loop
    for (int i = 0; i < n - 3; i++) {

        // Skip duplicate first elements
        if (i && nums[i] == nums[i - 1]) continue;

        // Fix second element with inner loop
        for (int j = i + 1; j < n - 2; j++) {

            // Skip duplicate second elements (but only from the second occurrence)
            // j > i+1 means we're past the first pick for this j slot
            if (j > i + 1 && nums[j] == nums[j - 1]) continue;

            // Two pointers for third and fourth elements
            int lo = j + 1;
            int hi = n - 1;

            while (lo < hi) {
                // Use long long to avoid overflow: (long long)nums[i] casts first element to 64-bit
                // Without this, four large ints might overflow 32-bit int
                long long s = (long long)nums[i] + nums[j] + nums[lo] + nums[hi];

                if (s == target) {
                    res.push_back({nums[i], nums[j], nums[lo], nums[hi]});
                    // Skip duplicates for lo and hi
                    while (lo < hi && nums[lo] == nums[lo + 1]) lo++;
                    while (lo < hi && nums[hi] == nums[hi - 1]) hi--;
                    lo++;
                    hi--;
                } else if (s < target) {
                    lo++;  // sum too small → increase lo
                } else {
                    hi--;  // sum too large → decrease hi
                }
            }
        }
    }

    return res;
}

int main() {
    vector<int> nums = {1, 0, -1, 0, -2, 2};
    auto res = fourSum(nums, 0);
    for (auto& q : res) cout << q[0]<<" "<<q[1]<<" "<<q[2]<<" "<<q[3] << endl;
    return 0;
}`,
              expectedOutput: `-2 -1 1 2
-2 0 0 2
-1 0 0 1`,
            },
          ],
          hints: [
            'Sort the array first, then use a nested loop for the first two elements.',
            'Use two pointers for the last two elements inside the nested loops.',
            'Use long long for the sum to avoid integer overflow with large values.',
          ],
          solution: `vector<vector<int>> fourSum(vector<int>& nums, int t) {
    sort(nums.begin(),nums.end()); vector<vector<int>> res; int n=nums.size();
    for(int i=0;i<n-3;i++){if(i&&nums[i]==nums[i-1])continue;for(int j=i+1;j<n-2;j++){if(j>i+1&&nums[j]==nums[j-1])continue;int l=j+1,r=n-1;while(l<r){long long s=(long long)nums[i]+nums[j]+nums[l]+nums[r];if(s==t){res.push_back({nums[i],nums[j],nums[l],nums[r]});while(l<r&&nums[l]==nums[l+1])l++;while(l<r&&nums[r]==nums[r-1])r--;l++;r--;}else if(s<t)l++;else r--;}}}return res;
}`,
        },
        {
          id: 'find-repeating-missing',
          slug: 'find-repeating-missing',
          title: 'Set Mismatch',
          type: 'problem',
          difficulty: 'hard',
          pattern: 'Math / XOR',
          problemStatement: 'An array contains values from 1 through n with one value repeated and one value missing. Return [repeated, missing].',
          examples: [{ input: '[1,2,2,4]', output: '[2,3]' }],
          conceptsRequired: ['arrays', 'math', 'XOR'],
          approaches: [
            {
              name: 'XOR + Bit Partitioning',
              intuition: 'XOR all array elements and 1..N. Result is repeating^missing. Use a set bit to split numbers into two groups and XOR each group separately to isolate the two values. Then verify.',
              steps: [
                'XOR all elements and all 1..N to get x = repeating ^ missing.',
                'Find any set bit in x (use x & (-x)).',
                'Partition elements (and 1..N) into two groups based on that bit; XOR each group to get two candidates a, b.',
                'Check: count occurrences of a in array. If count==2, a is repeating, b is missing. Else vice versa.',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `pair<int,int> findMissingRepeating(vector<int>& arr) {
    int n = arr.size();
    int xorAll = 0;
    for (int x : arr) xorAll ^= x;
    for (int i = 1; i <= n; i++) xorAll ^= i;
    int bit = xorAll & (-xorAll);
    int a = 0, b = 0;
    for (int x : arr) { if (x & bit) a ^= x; else b ^= x; }
    for (int i = 1; i <= n; i++) { if (i & bit) a ^= i; else b ^= i; }
    int countA = 0;
    for (int x : arr) if (x == a) countA++;
    if (countA == 2) return {a, b}; // a repeating, b missing
    return {b, a};
}`,
              starterCode: `#include <bits/stdc++.h>
using namespace std;

// Array contains 1..N but one number is repeated and one is missing
// pair<int,int> = a pair of two ints: {repeating, missing}
// XOR trick: a ^ a = 0, a ^ 0 = a (any number XORed with itself cancels out)
// xorAll & (-xorAll) = isolates the rightmost set bit
pair<int,int> findMissingRepeating(vector<int>& arr) {
    // Write your solution here

}

int main() {
    vector<int> test1 = {3, 1, 2, 5, 3};  // 3 repeats, 4 is missing
    auto [rep, miss] = findMissingRepeating(test1);
    cout << "Repeating: " << rep << ", Missing: " << miss << endl;
    // Expected: Repeating: 3, Missing: 4

    return 0;
}`,
              solutionWithComments: `#include <bits/stdc++.h>
using namespace std;

// Returns {repeating, missing}
pair<int,int> findMissingRepeating(vector<int>& arr) {

    int n = arr.size();

    // STEP 1: XOR all array elements AND all numbers 1..n
    // In a perfect [1..n] array, every number would cancel out → xorAll = 0
    // Since one is repeated (appears twice) and one is missing:
    // xorAll = repeating ^ repeating ^ missing (one extra repeating, one missing)
    //        = 0 ^ missing ^ repeating  (repeating cancels once, missing remains)
    //        = repeating ^ missing
    int xorAll = 0;
    for (int x : arr) xorAll ^= x;
    for (int i = 1; i <= n; i++) xorAll ^= i;

    // STEP 2: Find any bit that DIFFERS between repeating and missing
    // xorAll & (-xorAll) isolates the RIGHTMOST set bit
    // -xorAll in two's complement = flip all bits and add 1 → rightmost set bit stays
    int bit = xorAll & (-xorAll);

    // STEP 3: Partition all numbers (from array and from 1..n) into two groups:
    // Group A: numbers with this bit SET
    // Group B: numbers with this bit CLEAR
    // Each group's XOR gives one of the two candidates (repeating or missing)
    int a = 0, b = 0;
    for (int x : arr) { if (x & bit) a ^= x; else b ^= x; }
    for (int i = 1; i <= n; i++) { if (i & bit) a ^= i; else b ^= i; }

    // STEP 4: Verify which is repeating (appears twice) and which is missing
    int countA = 0;
    for (int x : arr) if (x == a) countA++;

    if (countA == 2) return {a, b};  // a appears twice → a is repeating, b is missing
    return {b, a};                   // b appears twice → b is repeating, a is missing
}

int main() {
    vector<int> arr = {3, 1, 2, 5, 3};
    auto [rep, miss] = findMissingRepeating(arr);
    cout << "Repeating: " << rep << ", Missing: " << miss << endl;
    return 0;
}`,
              expectedOutput: `Repeating: 3, Missing: 4`,
            },
          ],
          hints: [
            'XOR all elements with 1..N; the result is repeating XOR missing.',
            'Use any set bit of the XOR result to separate the two distinct values.',
            'After finding the two candidates, count occurrences to determine which is repeating.',
          ],
          solution: `pair<int,int> findRepMiss(vector<int>& arr) {
    int n=arr.size(),xr=0;
    for(int x:arr)xr^=x; for(int i=1;i<=n;i++)xr^=i;
    int bit=xr&(-xr),a=0,b=0;
    for(int x:arr)(x&bit)?a^=x:b^=x; for(int i=1;i<=n;i++)(i&bit)?a^=i:b^=i;
    int ca=0; for(int x:arr)if(x==a)ca++;
    return ca==2?make_pair(a,b):make_pair(b,a);
}`,
        },
        {
          id: 'max-product-subarray',
          slug: 'max-product-subarray',
          title: 'Maximum Product Subarray',
          type: 'problem',
          difficulty: 'medium',
          pattern: "Kadane's Variant / DP",
          conceptsRequired: ['arrays', 'dynamic programming'],
          leetcodeUrl: 'https://leetcode.com/problems/maximum-product-subarray/',
          approaches: [
            {
              name: 'Track Min and Max Product',
              intuition: 'A negative number can turn the minimum product into the maximum. Track both the current minimum and maximum product ending at each position.',
              steps: [
                'curMax = nums[0], curMin = nums[0], result = nums[0].',
                'For i from 1 to n-1:',
                '  temp = curMax.',
                '  curMax = max({nums[i], curMax*nums[i], curMin*nums[i]}).',
                '  curMin = min({nums[i], temp*nums[i], curMin*nums[i]}).',
                '  result = max(result, curMax).',
              ],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `int maxProduct(vector<int>& nums) {
    int curMax = nums[0], curMin = nums[0], res = nums[0];
    for (int i = 1; i < nums.size(); i++) {
        int tmp = curMax;
        curMax = max({nums[i], curMax * nums[i], curMin * nums[i]});
        curMin = min({nums[i], tmp * nums[i], curMin * nums[i]});
        res = max(res, curMax);
    }
    return res;
}`,
            },
          ],
          hints: [
            'Track both maximum and minimum product — a negative times a negative can give the maximum.',
            'At each step, the new max can come from: nums[i], max*nums[i], or min*nums[i].',
            'Save the old curMax before updating, as curMin needs it.',
          ],
          solution: `int maxProduct(vector<int>& nums) {
    int mx=nums[0],mn=nums[0],res=nums[0];
    for(int i=1;i<(int)nums.size();i++){
        int t=mx; mx=max({nums[i],mx*nums[i],mn*nums[i]}); mn=min({nums[i],t*nums[i],mn*nums[i]}); res=max(res,mx);
    }
    return res;
}`,
        },
        ...advancedArrayChecklistProblems.filter((topic) => topic.difficulty === 'hard'),
      ],
    },
  ],
};
