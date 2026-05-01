"use strict";
class StorageContainer {
    contents;
    constructor() {
        this.contents = [];
    }
    addItem(item) {
        this.contents.push(item);
    }
    getItem(index) {
        return this.contents[index];
    }
}
const names = new StorageContainer;
names.addItem("Shinas");
names.addItem("Muhammed");
console.log(names.getItem(0));
