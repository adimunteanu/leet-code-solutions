/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function (l1, l2) {
  result = new ListNode(0);
  head = result;
  carry = 0;

  while (l1 && l2) {
    const [newNode, carryOn] = getSummedNode(l1, l2, carry);
    result.next = newNode;
    carry = carryOn;
    l1 = l1.next;
    l2 = l2.next;
    result = result.next;
  }

  if (l1) {
    sumCarry(l1);
  } else {
    sumCarry(l2);
  }

  return head.next;
};

var result;
var head;
var carry;

function getSummedNode(l1, l2, carryOn) {
  const currentValue = (l1.val + l2.val + carryOn) % 10;
  carryOn = Math.floor((l1.val + l2.val + carryOn) / 10);
  const node = new ListNode(currentValue);
  return [node, carryOn];
}

function sumCarry(list) {
  result.next = list;
  while (list) {
    const newValue = (list.val + carry) % 10;
    carry = Math.floor((list.val + carry) / 10);
    list.val = newValue;

    result = list;
    list = list.next;
  }
  if (carry > 0) {
    result.next = new ListNode(carry);
  }
}
