class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map = {};

        for (let i = 0; i < nums.length; i++) {
            let needed = target - nums[i];

            if(map[needed] !== undefined) {
                return [map[needed], i];
            }
            map [nums[i]] = i;
        }

    }
}
