// 避免和同目录其他文件产生全局变量的冲突
export {};

console.log("=======03 基础类型 ==========");

// 1 基础类型: string | number | boolean
const studentName: string = "小王";
const age: number = 18;
const isStudent: boolean = true;
console.log("1) 基础类型: ", studentName, age, isStudent);

// 2 数组: 两种写法
const scores: number[] = [80, 90, 100];
const tags: Array<string> = ["前端", "Java", "Python"];
console.log("2) 数组: ", scores, tags);

// 3 元组: 固定长度 + 固定位置类型
const userInfo: [string, number] = ["小李", 60];
console.log("3) 元组: ", userInfo);

// 4 枚举: 用可读名称代替魔法数字
enum Level {
    Low,
    Mid,
    High,
}

const currentLevel: Level = Level.Mid;
console.log("4) 枚举: ", currentLevel, Level[currentLevel]);
