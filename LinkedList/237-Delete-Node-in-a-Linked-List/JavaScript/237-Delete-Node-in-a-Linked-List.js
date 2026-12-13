/*
Problem: 707. Design Linked List
Approach: Singly Linked List - Head Pointer
Time: O(n) worst case per operation
Space: O(n) total, O(1) auxiliary
*/

var Node = function(data) {
    this.data = data;
    this.next = null;
};

var MyLinkedList = function() {
    this.head = null;
};

MyLinkedList.prototype.get = function(index) {
    if (index < 0) {
        return -1;
    }

    let temp = this.head;
    let cnt = 0;

    while (temp) {
        if (cnt === index) {
            return temp.data;
        }

        temp = temp.next;
        cnt++;
    }

    return -1;
};

MyLinkedList.prototype.addAtHead = function(val) {
    let temp = new Node(val);
    temp.next = this.head;
    this.head = temp;
};

MyLinkedList.prototype.addAtTail = function(val) {
    let newNode = new Node(val);

    if (!this.head) {
        this.head = newNode;
        return;
    }

    let temp = this.head;

    while (temp.next) {
        temp = temp.next;
    }

    temp.next = newNode;
};

MyLinkedList.prototype.addAtIndex = function(index, val) {
    if (index <= 0) {
        this.addAtHead(val);
        return;
    }

    let temp = this.head;
    let cnt = 0;

    while (temp) {
        if (cnt === index - 1) {
            let newNode = new Node(val);
            newNode.next = temp.next;
            temp.next = newNode;
            return;
        }

        temp = temp.next;
        cnt++;
    }
};

MyLinkedList.prototype.deleteAtIndex = function(index) {
    if (!this.head || index < 0) {
        return;
    }

    if (index === 0) {
        this.head = this.head.next;
        return;
    }

    let temp = this.head;
    let prev = null;
    let cnt = 0;

    while (temp) {
        if (cnt === index) {
            prev.next = prev.next.next;
            break;
        }

        prev = temp;
        temp = temp.next;
        cnt++;
    }
};