/*
 * Meeting Rooms II
 *
 * Problem: Minimum number of rooms needed for all meetings.
 * Example: [[0,30],[5,10],[15,20]]  ->  2
 *
 * Pattern: Intervals (Medium)
 * Trick:   Sort starts and ends separately. Walk starts; if start < earliest end → new room, else reuse (end pointer++).
 * Time:    O(n log n)
 * Space:   O(n)
 */

function minMeetingRooms(intervals) {
  const starts = intervals.map(i => i[0]).sort((a, b) => a - b);
  const ends = intervals.map(i => i[1]).sort((a, b) => a - b);
  let rooms = 0, e = 0;
  for (const s of starts) {
    if (s < ends[e]) rooms++; // nobody has left yet
    else e++;                 // reuse the room that freed up
  }
  return rooms;
}

// Examples
console.log(minMeetingRooms([[0,30],[5,10],[15,20]])); // 2
console.log(minMeetingRooms([[7,10],[2,4]])); // 1
console.log(minMeetingRooms([[1,5],[2,6],[3,7],[5,8]])); // 3
console.log(minMeetingRooms([])); // 0
