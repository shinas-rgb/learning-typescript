class StorageContainer<T> {
  private contents: T[];

  constructor() {
    this.contents = []
  }

  addItem(item: T): void {
    this.contents.push(item)
  }

  getItem(index: number): T | undefined {
    return this.contents[index]
  }
}

const names = new StorageContainer<string>;

names.addItem("Shinas")
names.addItem("Muhammed")
console.log(names.getItem(0))
