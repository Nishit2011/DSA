/*
 * Word Ladder
 *
 * Problem: Shortest transformation from beginWord to endWord changing one letter at a time, each word in the list. Return the number of words in the sequence, or 0.
 * Example: hit → cog, list [hot,dot,dog,lot,log,cog]  ->  5 (hit→hot→dot→dog→cog)
 *
 * Pattern: Graphs (Hard)
 * Trick:   BFS from beginWord. Neighbours = change each position to a–z and keep words in the Set. Delete from the Set when visited.
 * Time:    O(N · L · 26)
 * Space:   O(N · L)
 */

function ladderLength(beginWord, endWord, wordList) {
  const words = new Set(wordList);
  if (!words.has(endWord)) return 0;
  let queue = [beginWord], steps = 1;
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  while (queue.length) {
    const next = [];
    for (const word of queue) {
      for (let i = 0; i < word.length; i++) {
        for (const ch of letters) {
          const cand = word.slice(0, i) + ch + word.slice(i + 1);
          if (cand === endWord) return steps + 1;
          if (words.has(cand)) { words.delete(cand); next.push(cand); }
        }
      }
    }
    queue = next; steps++;
  }
  return 0;
}

// Examples
console.log(ladderLength("hit", "cog", ["hot","dot","dog","lot","log","cog"])); // 5
console.log(ladderLength("hit", "cog", ["hot","dot","dog","lot","log"])); // 0
console.log(ladderLength("a", "c", ["a","b","c"])); // 2
