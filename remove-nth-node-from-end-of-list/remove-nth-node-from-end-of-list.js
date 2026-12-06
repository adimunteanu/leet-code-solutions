/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
var removeNthFromEnd = function (head, n) {
  let curr = head;
  let length = 0;

  while (curr) {
    length++;
    curr = curr.next;
  }

  const toRemove = length - n;
  curr = head;
  let parentOfToRemove = curr;

  for (let i = 0; i < toRemove; i++) {
    parentOfToRemove = curr;
    curr = curr.next;
  }

  parentOfToRemove.next = curr?.next || null;

  return head;
};
