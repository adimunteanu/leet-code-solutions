/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var deleteDuplicates = function (head) {
  let list = head;
  let first = head;

  while (first && first.next) {
    let result = removeConsecutiveDuplicates(curr);
    if (first !== result) {
      list = first;
      first = result;
    } else {
      break;
    }
  }

  let previous = list;
  let curr = previous.next;

  while (curr) {
    let result = removeConsecutiveDuplicates(curr);
    if (curr === result) {
      curr = curr.next;
    } else {
      curr = result;
    }
  }
};

function removeConsecutiveDuplicates(head) {
  if (head && head.val !== head?.next.val) {
    return head;
  }

  return removeConsecutiveDuplicates(head.next);
}
