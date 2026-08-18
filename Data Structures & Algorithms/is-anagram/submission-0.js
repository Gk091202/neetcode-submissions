class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
       if (s.length !== t.length) return false;

       const sMap = s.split('').sort().join('');
       const tMap = t.split('').sort().join('');

       return sMap === tMap;
    }
}